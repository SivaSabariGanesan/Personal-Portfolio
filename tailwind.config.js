/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // "Sabari" Bold Cinematic Palette
        obsidian:    '#0B0B0C',   // Near-black dark canvas
        surface:     '#131315',   // Elevated console layer
        'surface-2': '#1B1B1E',   // Interactive card surface
        'surface-3': '#25252A',   // Border highlight
        bone:        '#F5F2ED',   // Off-white primary text
        muted:       '#8A8A93',   // Editorial secondary text
        grid:        '#222226',   // Asymmetric grid borders
        
        // Single Electric Accent
        cyan:        '#00E5FF',   // Electric Cyan
        orange:      '#00E5FF',   // Mapped to cyan for backward compatibility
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
