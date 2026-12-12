import React from 'react';

/**
 * Infinite editorial ticker. Content is duplicated once and translated by 50%
 * so the loop is seamless. Pauses on hover / keyboard focus.
 */
export function Marquee({
  items = [],
  className = '',
  textClassName = '',
  duration = 46,
  tone = 'dark',
}) {
  const diamond =
    tone === 'dark'
      ? 'border-[#B66F51]/70'
      : 'border-[#E9DDCC]/50';

  const renderGroup = (duplicate = false) => (
    <div className="marquee-group" aria-hidden={duplicate ? 'true' : undefined} key={duplicate ? 'b' : 'a'}>
      {items.map((item, index) => (
        <span className="marquee-item" key={`${index}-${typeof item === 'string' ? item : 'node'}`}>
          {typeof item === 'string' ? (
            <span className={textClassName}>{item}</span>
          ) : (
            item
          )}
          <span
            aria-hidden="true"
            className={`inline-block h-1.5 w-1.5 shrink-0 rotate-45 border ${diamond}`}
          />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`marquee ${className}`}
      style={{ '--marquee-duration': `${duration}s` }}
    >
      <div className="marquee-track">
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}
