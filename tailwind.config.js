/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0B0F17',
        'bg-card': '#111726',
        'bg-alt': '#161F30',
        primary: '#6366F1',
        'primary-hover': '#4F46E5',
        accent: '#38BDF8',
        'accent-purple': '#818CF8',
        gray: '#94A3B8',
        muted: '#64748B',
        white: '#F8FAFC',
        text: '#94A3B8',
        border: '#1E293B',
        'border-light': '#334155',
        card: '#111726',
        'card-dark': '#0D1321',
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
