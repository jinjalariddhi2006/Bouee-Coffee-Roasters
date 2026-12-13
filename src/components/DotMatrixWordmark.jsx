import React, { useEffect, useRef } from 'react';

const PALETTE = ['#FFFDF8', '#F7F1E7', '#EAD4AE', '#DDB987'];

/**
 * Interactive HTML5 Canvas Particle Wordmark ("BOUÉE").
 * Sweeping the cursor scatters particles outward before they spring smoothly
 * back into crisp letter formation.
 */
export function DotMatrixWordmark({ text = 'BOUÉE', className = '' }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let particles = [];
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animId = null;
    let isVisible = true;
    const pointer = { x: -9999, y: -9999, active: false };

    const buildParticles = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(120, Math.min(220, Math.floor(width * 0.2)));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Offscreen rasterization of the wordmark
      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const octx = off.getContext('2d');
      if (!octx) return;

      const fontSize = Math.min(height * 0.86, width * 0.21);
      octx.clearRect(0, 0, width, height);
      octx.fillStyle = '#FFFFFF';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.font = `800 ${fontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;

      // Draw slightly spread tracking
      const chars = text.split('');
      const widths = chars.map((ch) => octx.measureText(ch).width);
      const letterGap = fontSize * 0.08;
      const totalTextWidth =
        widths.reduce((sum, w) => sum + w, 0) + letterGap * (chars.length - 1);
      let cursorX = (width - totalTextWidth) / 2;

      chars.forEach((ch, idx) => {
        const cw = widths[idx];
        octx.fillText(ch, cursorX + cw / 2, height * 0.54);
        cursorX += cw + letterGap;
      });

      const imgData = octx.getImageData(0, 0, width, height).data;
      const step = width < 540 ? 4 : 5;
      const nextParticles = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = imgData[(y * width + x) * 4 + 3];
          if (alpha > 110) {
            const seed = (x * 17 + y * 31) % PALETTE.length;
            nextParticles.push({
              homeX: x,
              homeY: y,
              x,
              y,
              vx: 0,
              vy: 0,
              size: step * 0.42,
              color: PALETTE[seed],
            });
          }
        }
      }

      particles = nextParticles;
    };

    const drawStatic = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!isVisible) {
        animId = null;
        return;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const radius = Math.max(75, width * 0.085);
      const spring = 0.068;
      const damping = 0.84;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radius * radius && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = ((radius - dist) / radius) * 14;
            const nx = dx / dist;
            const ny = dy / dist;
            // Radial push + subtle tangential swirl
            p.vx += nx * force - ny * force * 0.22;
            p.vy += ny * force + nx * force * 0.22;
          }
        }

        p.vx += (p.homeX - p.x) * spring;
        p.vy += (p.homeY - p.y) * spring;
        p.vx *= damping;
        p.vy *= damping;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReduced) {
        drawStatic();
        return;
      }
      if (!animId && isVisible) {
        animId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleTouchMove = (e) => {
      if (!e.touches[0]) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.touches[0].clientX - rect.left;
      pointer.y = e.touches[0].clientY - rect.top;
      pointer.active = true;
    };

    buildParticles();
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        buildParticles();
        startLoop();
      });
    }
    startLoop();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            buildParticles();
            if (prefersReduced) drawStatic();
          })
        : null;
    resizeObserver?.observe(container);

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? true;
              if (isVisible) startLoop();
            },
            { threshold: 0.05 }
          )
        : null;
    intersectionObserver?.observe(container);

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    canvas.addEventListener('touchend', handlePointerLeave);

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handlePointerLeave);
    };
  }, [text]);

  return (
    <div ref={containerRef} className={`w-full select-none ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="block w-full cursor-crosshair" />
    </div>
  );
}
