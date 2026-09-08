/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory:    '#F4F1EA',
        ink:      '#171717',
        'warm-gray':  '#6B6862',
        burgundy: '#6E1F2A',
        taupe:    '#D8D2C8',
        'taupe-light': '#EDE9E3',
        'ink-light':   '#2E2E2E',
      },
      fontFamily: {
        serif:   ['"DM Serif Display"', 'Georgia', 'serif'],
        sans:    ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'Menlo', 'Monaco', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem', letterSpacing: '0.08em' }],
      },
      animation: {
        'blink': 'blink 1.1s step-end infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      letterSpacing: {
        'editorial': '0.12em',
        'wide-mono': '0.08em',
      },
      lineHeight: {
        'editorial': '1.05',
        'tight-serif': '1.1',
      },
    },
  },
  plugins: [],
}
