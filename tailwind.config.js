/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0D0E11',
        surface: '#14161A',
        'surface-2': '#191B20',
        border: '#292C33',
        'border-strong': '#383C45',
        primary: '#E8E8EA',
        secondary: '#A1A4AD',
        muted: '#6F737D',
        accent: '#9B8AFB',
        'accent-hover': '#B4A7FF',
        status: '#55D68A',
        // Backward-compat aliases if needed by existing components
        card: '#14161A',
        'card-dark': '#0D0E11',
        white: '#E8E8EA',
        gray: '#A1A4AD',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
