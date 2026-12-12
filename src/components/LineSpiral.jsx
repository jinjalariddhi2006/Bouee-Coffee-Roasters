import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const DEFAULT_COLORS = [
  'rgba(182, 111, 81, 0.55)',
  'rgba(158, 83, 41, 0.42)',
  'rgba(56, 37, 30, 0.28)',
  'rgba(233, 221, 204, 0.85)',
];

/**
 * Subtle animated line spiral drawn on canvas. Brand palette only.
 * Used as a quiet decorative accent behind editorial copy.
 */
export function LineSpiral({
  className = '',
  lines = 5,
  density = 360,
  colors = DEFAULT_COLORS,
}) {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let time = 0;
    let running = true;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxRadius = Math.min(width, height) * 0.46;

      for (let line = 0; line < lines; line += 1) {
        ctx.beginPath();

        for (let point = 0; point <= density; point += 1) {
          const p = point / density;
          const angle =
            p * Math.PI * 6.4 +
            time * 0.16 +
            (line / lines) * Math.PI * 2;
          const radius =
            maxRadius *
            (0.1 + 0.9 * p) *
            (1 + 0.055 * Math.sin(time * 0.22 + line));
          const x = cx + Math.cos(angle) * radius;
          const y = cy + Math.sin(angle) * radius * 0.9;

          if (point === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.globalAlpha = 0.16 + 0.16 * Math.sin(time * 0.3 + line * 1.7);
        ctx.strokeStyle = colors[line % colors.length];
        ctx.lineWidth = line % 2 === 0 ? 1.1 : 0.7;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    };

    const tick = () => {
      if (!running) return;
      if (visible) {
        time += reduced ? 0 : 0.006;
        draw();
      }
      if (!reduced) frame = window.requestAnimationFrame(tick);
    };

    resize();
    draw();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw();
    });
    resizeObserver.observe(canvas);

    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: '120px' }
    );
    intersection.observe(canvas);

    if (!reduced) frame = window.requestAnimationFrame(tick);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
    };
  }, [colors, density, lines, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
