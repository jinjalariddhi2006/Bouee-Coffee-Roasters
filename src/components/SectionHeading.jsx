import React from 'react';
import { ScrollReveal } from './ScrollReveal';

/**
 * Editorial section masthead. Deliberately not a card: a label, a large
 * serif statement with an italic accent, an optional ghost numeral and rule.
 */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  index,
  tone = 'dark',
  align = 'left',
  action,
  immediate = false,
  className = '',
}) {
  const isDark = tone === 'dark';
  const isCenter = align === 'center';

  return (
    <ScrollReveal
      immediate={immediate}
      className={`${isCenter ? 'mx-auto max-w-3xl text-center' : ''} ${className}`}
    >
      <div
        className={`flex items-start justify-between gap-8 ${
          isCenter ? 'flex-col items-center' : ''
        }`}
      >
        <div className={isCenter ? '' : 'max-w-3xl'}>
          {eyebrow && (
            <p
              className={`editorial-label ${isCenter ? 'justify-center' : ''} ${
                isDark ? 'text-[#9E5329]' : 'text-[#C98A6B]'
              }`}
            >
              {eyebrow}
            </p>
          )}

          <h2
            className={`type-section mt-5 font-normal text-balance ${
              isDark ? 'text-[#241914]' : 'text-[#FFFDF8]'
            }`}
          >
            {title}
            {accent && (
              <>
                {' '}
                <span className={`italic ${isDark ? 'text-[#9E5329]' : 'text-[#E9DDCC]'}`}>
                  {accent}
                </span>
              </>
            )}
          </h2>

          {description && (
            <p
              className={`mt-5 text-sm leading-relaxed sm:text-base ${
                isDark ? 'text-[#38251E]/75' : 'text-[#E9DDCC]/75'
              }`}
            >
              {description}
            </p>
          )}
        </div>

        {index && !isCenter && (
          <span
            aria-hidden="true"
            className={`hidden shrink-0 font-serif text-[6.5rem] font-light leading-[0.65] tracking-tighter sm:block ${
              isDark ? 'text-[#38251E]/[0.07]' : 'text-[#F7F1E7]/[0.09]'
            }`}
          >
            {index}
          </span>
        )}
      </div>

      {action && <div className={`mt-7 ${isCenter ? 'flex justify-center' : ''}`}>{action}</div>}
    </ScrollReveal>
  );
}
