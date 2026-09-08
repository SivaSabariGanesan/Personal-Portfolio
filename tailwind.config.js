/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // New palette — Pale Blue Gray system
        bg:           '#E9EEF2',     // pale blue gray
        graphite:     '#17212B',     // major headings / navigation
        charcoal:     '#20262D',     // primary text
        slate:        '#68737D',     // secondary text
        steel:        '#315A72',     // accent / interactive
        'cool-gray':  '#C7D0D7',    // borders / dividers
        'bg-surface': '#DDE4E9',    // slightly darker surface
        'bg-deep':    '#D0D8DF',    // deepest background variant

        // Legacy names for backward compatibility in any missed references
        ivory:        '#E9EEF2',
        ink:          '#17212B',
        'ink-light':  '#20262D',
        'warm-gray':  '#68737D',
        burgundy:     '#315A72',
        taupe:        '#C7D0D7',
        'taupe-light':'#DDE4E9',
      },
      fontFamily: {
        serif:  ['"DM Serif Display"', 'Georgia', 'serif'],
        sans:   ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono:   ['"JetBrains Mono"', 'Menlo', 'Monaco', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem', letterSpacing: '0.08em' }],
      },
      animation: {
        blink: 'blink 1.1s step-end infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':       { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
