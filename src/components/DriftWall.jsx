import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import './DriftWall.css';

/**
 * DriftWall — an art-directed, continuously drifting 3D wall of photographs.
 *
 * The wall is purely decorative (the accessible title and description live in
 * the surrounding section), so the image plane is aria-hidden while the motion
 * control stays keyboard operable.
 */

const GOLDEN = 0.6180339887;

function normalise(images) {
  return images
    .map((image) => {
      if (typeof image === 'string') return { src: image, alt: '' };
      return { src: image?.src, alt: image?.alt || '' };
    })
    .filter((image) => Boolean(image.src));
}

export function DriftWall({
  images = [],
  columns = 5,
  tileWidth = 200,
  tileHeight = 132,
  gap = 18,
  tilt = 12,
  turn = -10,
  perspective = 1200,
  depth = 100,
  speed = 24,
  direction = 'up',
  variance = 0.35,
  parallax = 0.35,
  lift = 42,
  fade = 0.65,
  dim = 0.8,
  pauseOnHover = true,
  overlayColor = '#38251E',
  fadeColor = '#F7F1E7',
  className = '',
}) {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const columnRefs = useRef([]);
  const hoverRef = useRef(false);
  const visibleRef = useRef(true);
  const manualPauseRef = useRef(false);
  const [width, setWidth] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);
  const reduced = useReducedMotion();

  const normalised = useMemo(() => normalise(images), [images]);

  // Measure the wall so columns and tile sizes can adapt without media-query drift.
  useEffect(() => {
    const node = rootRef.current;
    if (!node) return undefined;

    const observer = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width);
    });
    observer.observe(node);
    setWidth(node.getBoundingClientRect().width);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    manualPauseRef.current = manualPaused;
  }, [manualPaused]);

  const columnCount =
    width === 0
      ? 0
      : width < 520
        ? Math.min(columns, 2)
        : width < 900
          ? Math.min(columns, 3)
          : columns;

  const scale =
    width < 520 ? 0.56 : width < 900 ? 0.72 : Math.min(1, Math.max(0.78, width / 1500));

  const tileW = Math.round(tileWidth * scale);
  const tileH = Math.round(tileHeight * scale);
  const tileGap = Math.round(gap * scale);

  const columnItems = useMemo(() => {
    if (!columnCount || normalised.length === 0) return [];

    return Array.from({ length: columnCount }, (_, column) => {
      const slice = normalised.filter((_, index) => index % columnCount === column);
      return slice.length ? slice : normalised.slice(0, 6);
    });
  }, [normalised, columnCount]);

  const cycle = columnItems[0] ? columnItems[0].length * (tileH + tileGap) : 0;

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage || !cycle || columnItems.length === 0) return undefined;

    const columnEls = columnRefs.current;
    const offsets = columnItems.map((_, index) => ((index * GOLDEN) % 1) * cycle);
    const columnSpeeds = columnItems.map((_, index) => {
      const sway = ((index * 7) % 10) / 10;
      return 1 + (index % 2 === 0 ? variance : -variance) * (0.35 + sway * 0.65);
    });
    const columnDepth = columnItems.map((_, index) => ((index % 3) - 1) * depth * 0.08);

    let px = 0;
    let py = 0;
    let targetX = 0;
    let targetY = 0;
    let frame = 0;
    let last = performance.now();

    const positionColumns = () => {
      columnEls.forEach((element, index) => {
        if (!element) return;
        const progress = offsets[index] % cycle;
        // Start mid-cycle so the two stacked copies always cover the viewport
        // while translating by a full cycle keeps the loop seamless.
        const y =
          direction === 'down' ? progress - cycle / 2 : -progress + cycle / 2;
        element.style.transform = `translate3d(0, ${y}px, ${columnDepth[index]}px)`;
      });
    };

    const setStageTransform = (x, y) => {
      stage.style.transform = `translate3d(${x}px, ${y}px, 0) rotateX(${
        tilt - y * 0.02
      }deg) rotateZ(${turn + x * 0.018}deg)`;
    };

    positionColumns();
    setStageTransform(0, 0);

    if (reduced) return undefined;

    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      const rect = root.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onPointerEnter = (event) => {
      if (event.pointerType !== 'touch') hoverRef.current = true;
    };

    const onPointerLeave = () => {
      hoverRef.current = false;
      targetX = 0;
      targetY = 0;
    };

    const intersection = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { rootMargin: '120px' }
    );
    intersection.observe(root);

    root.addEventListener('pointermove', onPointerMove, { passive: true });
    root.addEventListener('pointerenter', onPointerEnter);
    root.addEventListener('pointerleave', onPointerLeave);

    const animate = (now) => {
      const delta = Math.min(now - last, 80) / 1000;
      last = now;

      const hovering = pauseOnHover && hoverRef.current;
      const paused = manualPauseRef.current || hovering || !visibleRef.current;

      if (!paused) {
        for (let index = 0; index < offsets.length; index += 1) {
          offsets[index] = (offsets[index] + speed * columnSpeeds[index] * delta) % cycle;
        }
      }

      px += (targetX - px) * 0.055;
      py += (targetY - py) * 0.055;
      setStageTransform(px * parallax * 26, py * parallax * 18);
      positionColumns();

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      root.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('pointerenter', onPointerEnter);
      root.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [
    columnItems,
    cycle,
    depth,
    direction,
    parallax,
    pauseOnHover,
    reduced,
    speed,
    tilt,
    turn,
    variance,
  ]);

  if (normalised.length === 0) return null;

  return (
    <div
      ref={rootRef}
      className={`driftwall ${className}`}
      style={{
        '--dw-tile-w': `${tileW}px`,
        '--dw-tile-h': `${tileH}px`,
        '--dw-gap': `${tileGap}px`,
        '--dw-lift': `${lift}px`,
        '--dw-dim': dim,
        '--dw-overlay': overlayColor,
        '--dw-fade-color': fadeColor,
        perspective: `${perspective}px`,
      }}
    >
      <div className="driftwall__plane-wrap" aria-hidden="true">
        <div ref={stageRef} className="driftwall__stage">
          {columnItems.map((column, columnIndex) => (
            <div
              key={`column-${columnIndex}`}
              ref={(element) => {
                columnRefs.current[columnIndex] = element;
              }}
              className="driftwall__column"
            >
              {[...column, ...column].map((image, tileIndex) => (
                <figure key={`${image.src}-${tileIndex}`} className="driftwall__tile">
                  <img
                    src={image.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      const tile = event.currentTarget.closest('.driftwall__tile');
                      if (tile) tile.classList.add('is-missing');
                      event.currentTarget.removeAttribute('src');
                    }}
                  />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div
        className="driftwall__fade driftwall__fade--top"
        style={{ height: `${Math.round(fade * 16)}%` }}
        aria-hidden="true"
      />
      <div
        className="driftwall__fade driftwall__fade--bottom"
        style={{ height: `${Math.round(fade * 22)}%` }}
        aria-hidden="true"
      />

      {!reduced && (
        <button
          type="button"
          onClick={() => setManualPaused((value) => !value)}
          aria-pressed={manualPaused}
          className="driftwall__control"
        >
          {manualPaused ? (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{manualPaused ? 'Play wall' : 'Pause wall'}</span>
        </button>
      )}
    </div>
  );
}

export default DriftWall;
