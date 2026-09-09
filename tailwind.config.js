/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // "Sabari" Signature Developer System Palette
        obsidian:    '#090909',   // Deep obsidian black canvas
        surface:     '#121212',   // Elevated console layer
        'surface-2': '#181818',   // Interactive card surface
        'surface-3': '#222222',   // Border highlight
        bone:        '#F1EEE7',   // Off-white primary text
        muted:       '#85827A',   // Editorial secondary text
        grid:        '#292824',   // Technical grid borders
        line:        '#292824',   // Fine dividing lines
        
        // Single Signal Accent (Zero Cyan/Emerald Overkill)
        signal:      '#FF5A1F',   // Warm Signal Orange
        orange:      '#FF5A1F',   // Signal Orange
        cyan:        '#00E5FF',   // Legacy cyan fallback
        emerald:     '#00F5A0',   // Live badge
        indigo:      '#6366F1',   // Accent secondary
      },
      fontFamily: {
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Menlo', 'monospace'],
      },
      fontSize: {
        'display-huge': ['clamp(2.8rem, 6.5vw, 6.2rem)', { lineHeight: '0.94', letterSpacing: '-0.035em' }],
        'stat-huge':    ['clamp(3.2rem, 8vw, 7.5rem)', { lineHeight: '0.92', letterSpacing: '-0.04em' }],
      },
    },
  },
  plugins: [],
};
