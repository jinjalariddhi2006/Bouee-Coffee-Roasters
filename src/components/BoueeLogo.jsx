import React from 'react';

/**
 * Clean vector recreation of the Bouée Coffee Roasters architectural wordmark
 * referenced directly from logo.jpg and the Piplod storefront sign—featuring
 * the signature buoy ring inside the U and curved COFFEE ROASTERS sub-band,
 * free of seasonal holiday decorations.
 */
export function BoueeLogo({
  variant = 'dark',
  className = 'h-10 w-auto',
  showSubtitle = true,
}) {
  const palette = {
    dark: {
      text: '#38251E',
      accent: '#9E5329',
      subBg: '#38251E',
      subText: '#F7F1E7',
    },
    light: {
      text: '#FFFDF8',
      accent: '#E9DDCC',
      subBg: '#B66F51',
      subText: '#FFFDF8',
    },
    amber: {
      text: '#9E5329',
      accent: '#38251E',
      subBg: '#38251E',
      subText: '#F7F1E7',
    },
  }[variant] || {
    text: '#38251E',
    accent: '#9E5329',
    subBg: '#38251E',
    subText: '#F7F1E7',
  };

  return (
    <svg
      viewBox="0 0 280 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Bouée Coffee Roasters"
    >
      {/* Acute accent over first E */}
      <path d="M180 12L193 4L198 11L183 18Z" fill={palette.text} />

      {/* B */}
      <path
        d="M16 20H46C57 20 63 26 63 34C63 39.5 59.5 43.5 55 45.5C61 47.5 65 52.5 65 59C65 68 58 74 46 74H16V20ZM33 41H43C46.5 41 48.5 39 48.5 36C48.5 33 46.5 31 43 31H33V41ZM33 63H44C47.8 63 50 60.8 50 57.5C50 54.2 47.8 52 44 52H33V63Z"
        fill={palette.text}
      />

      {/* O */}
      <path
        d="M95 19C112 19 124 30.5 124 47C124 63.5 112 75 95 75C78 75 66 63.5 66 47C66 30.5 78 19 95 19ZM95 33.5C87.8 33.5 83.2 39 83.2 47C83.2 55 87.8 60.5 95 60.5C102.2 60.5 106.8 55 106.8 47C106.8 39 102.2 33.5 95 33.5Z"
        fill={palette.text}
      />

      {/* U with integrated buoy emblem cutout */}
      <path
        d="M128 20H145V48.5C145 54.5 148.4 58.2 153.5 58.2C158.6 58.2 162 54.5 162 48.5V20H179V49C179 65.5 168.5 75 153.5 75C138.5 75 128 65.5 128 49V20Z"
        fill={palette.text}
      />
      {/* Signature buoy ring emblem nestled in U */}
      <ellipse cx="153.5" cy="36.5" rx="7.2" ry="10.2" stroke={palette.accent} strokeWidth="2.4" />
      <line x1="153.5" y1="26.5" x2="153.5" y2="46.5" stroke={palette.accent} strokeWidth="1.6" />
      <line x1="146.5" y1="36.5" x2="160.5" y2="36.5" stroke={palette.accent} strokeWidth="1.4" />

      {/* First E (with acute accent above) */}
      <path
        d="M184 20H222V32.5H200.5V41H219V52.5H200.5V61.5H222.5V74H184V20Z"
        fill={palette.text}
      />

      {/* Second E */}
      <path
        d="M227 20H265V32.5H243.5V41H262V52.5H243.5V61.5H265.5V74H227V20Z"
        fill={palette.text}
      />

      {showSubtitle && (
        <g>
          <rect x="52" y="77" width="176" height="17" rx="8.5" fill={palette.subBg} />
          <text
            x="140"
            y="89"
            textAnchor="middle"
            fill={palette.subText}
            fontSize="10"
            fontWeight="700"
            letterSpacing="2.4"
            fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          >
            COFFEE ROASTERS
          </text>
        </g>
      )}
    </svg>
  );
}
