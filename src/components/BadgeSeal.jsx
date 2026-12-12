import React, { useId } from 'react';

/**
 * Rotating circular seal built around the supplied logo.jpg.
 * The outer ring of type slowly orbits; it pauses on hover.
 */
export function BadgeSeal({
  size = 148,
  className = '',
  tone = 'light',
  label = 'BOUÉE · COFFEE ROASTERS · PIPLOD · SURAT · SINCE 2025 · ',
}) {
  const pathId = `bouee-seal-${useId().replace(/[:]/g, '')}`;
  const ring = tone === 'light' ? '#F7F1E7' : '#38251E';
  const ringMuted = tone === 'light' ? 'rgba(247,241,231,0.45)' : 'rgba(56,37,30,0.4)';

  return (
    <div
      className={`relative shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <div className="seal-spin absolute inset-0">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <defs>
            <path
              id={pathId}
              d="M 50,50 m -39,0 a 39,39 0 1,1 78,0 a 39,39 0 1,1 -78,0"
            />
          </defs>
          <circle
            cx="50"
            cy="50"
            r="47.2"
            fill="none"
            stroke={ringMuted}
            strokeWidth="0.45"
          />
          <text
            fill={ring}
            fontSize="5.9"
            letterSpacing="2.35"
            fontFamily="'JetBrains Mono', monospace"
          >
            <textPath href={`#${pathId}`}>{label}</textPath>
          </text>
        </svg>
      </div>

      <div className="absolute inset-0 grid place-items-center">
        <div className="h-[56%] w-[56%] overflow-hidden rounded-full border border-[#B66F51]/40 bg-[#F7F1E7] shadow-[0_10px_30px_-12px_rgba(36,25,20,0.45)]">
          <img
            src="/assets/logo/logo.jpg"
            alt=""
            width="150"
            height="150"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
