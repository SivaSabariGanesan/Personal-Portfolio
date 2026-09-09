/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // THE DEVELOPER WORLD — Signature Multi-Spectral Palette
        obsidian:    '#0A0D10',   // deep cosmic obsidian void
        surface:     '#11161B',   // structural console surface
        'surface-2': '#182027',   // elevated interactive layer
        'surface-3': '#222C36',   // interactive focus highlight
        bone:        '#F0F4F8',   // radiant luminescent bone
        muted:       '#8696A7',   // technical steel muted text
        grid:        '#1E2732',   // mathematical matrix lines
        
        // Dynamic Accent Spectrum
        orange:      '#FF6B2C',   // solar amber — primary action & discovery
        amber:       '#FFB020',   // sub-telemetry highlight
        emerald:     '#00E5A3',   // quantum green — live verified channels & online beacons
        violet:      '#9D4EDD',   // refractive crystal depth & neural nodes
        cyan:        '#00D4FF',   // laser data paths & stream packets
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
