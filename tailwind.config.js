/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0A0D14',
        'bg-card': '#10141D',
        'bg-card-dark': '#0B0E17',
        'bg-alt': '#141A26',
        gold: '#E5A93C',
        'gold-light': '#F3C76F',
        'gold-hover': '#D99828',
        'gold-dim': 'rgba(229, 169, 60, 0.12)',
        primary: '#E5A93C',
        accent: '#E5A93C',
        emerald: '#10B981',
        'emerald-dim': 'rgba(16, 185, 129, 0.12)',
        gray: '#94A3B8',
        muted: '#64748B',
        white: '#F8FAFC',
        text: '#94A3B8',
        border: '#1E2638',
        'border-light': '#2A354C',
        card: '#10141D',
        'card-dark': '#0B0E17',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      animation: {
        'blink': 'blink 1.2s step-end infinite',
        'fade-in': 'fadeIn 0.5s ease forwards',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
