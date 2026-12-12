/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F7F1E7',
        'warm-white': '#FFFDF8',
        beige: '#E9DDCC',
        espresso: '#38251E',
        'coffee-deep': '#241914',
        terracotta: '#B66F51',
        'roast-amber': '#9E5329',
        sage: '#5E6B52',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        editorial: '0.18em',
        widest2: '0.24em',
      },
      boxShadow: {
        editorial: '0 24px 60px -24px rgba(36, 25, 20, 0.16)',
        soft: '0 10px 30px -15px rgba(56, 37, 30, 0.12)',
      },
    },
  },
  plugins: [],
};
