/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#282C33',
        primary: '#C778DD',
        accent: '#C778DD',
        gray: '#ABB2BF',
        muted: '#ABB2BF',
        white: '#FFFFFF',
        text: '#ABB2BF',
        border: '#ABB2BF',
        card: '#282C33',
        'card-dark': '#282C33',
      },
      fontFamily: {
        mono: ['"Fira Code"', '"JetBrains Mono"', 'monospace'],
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
