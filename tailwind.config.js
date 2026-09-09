/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // THE DEVELOPER WORLD — Electric Cyan & Quantum Emerald Signature Palette
        obsidian:    '#080B0E',   // deep interstellar obsidian void
        surface:     '#0E1318',   // architectural command surface
        'surface-2': '#151D24',   // elevated interactive layer
        'surface-3': '#1E2832',   // interactive focus highlight
        bone:        '#F0F6FC',   // radiant luminescent bone white
        muted:       '#7E8E9F',   // technical steel muted specs
        grid:        '#18222C',   // mathematical wireframe lines
        
        // Zero Orange — Replaced with Electric Cyan & Quantum Emerald Spectrum
        orange:      '#00E5FF',   // mapped to Electric Cyan for instant seamless theme transition
        cyan:        '#00E5FF',   // electric cyan — primary discovery & active action
        emerald:     '#00F5A0',   // quantum emerald — verified state, beacons & channels
        violet:      '#8B5CF6',   // deep ultraviolet — refractive depth & neural connections
        indigo:      '#6366F1',   // structural laser lines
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
