/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // THE DEVELOPER WORLD — Color System
        obsidian:  '#0D0E0C',   // primary background — the void
        surface:   '#151713',   // elevated surface — cards, panels
        bone:      '#E8E5D8',   // primary text — warm off-white
        muted:     '#7D8076',   // secondary text — labels, descriptions
        orange:    '#FF5A1F',   // signal orange — active / discovery / CTA
        grid:      '#292C27',   // grid lines, fine dividers, skeleton
        'surface-2': '#1C1F19', // mid-surface
      },
      fontFamily: {
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Menlo', 'monospace'],
      },
      fontSize: {
        'world': ['clamp(3rem, 8vw, 7rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'hero':  ['clamp(2.5rem, 6vw, 5.5rem)', { lineHeight: '0.96', letterSpacing: '-0.025em' }],
        'title': ['clamp(1.5rem, 3vw, 2.5rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        'label': ['0.625rem', { lineHeight: '1', letterSpacing: '0.18em' }],
        'sys':   ['0.7rem', { lineHeight: '1.4', letterSpacing: '0.06em' }],
      },
      transitionTimingFunction: {
        'world': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'enter': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};
