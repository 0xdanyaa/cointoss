/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        gold: {
          DEFAULT: '#f5c842',
          dark: '#c8950a',
          glow: 'rgba(245,200,66,0.25)',
        },
        heads: '#4fc3a1',
        tails: '#a78bfa',
        surface: {
          DEFAULT: '#12121a',
          2: '#1a1a26',
          light: '#ffffff',
          'light-2': '#eeecea',
        },
      },
      keyframes: {
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.6)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'pop-in': 'popIn 0.3s cubic-bezier(0.34,1.56,0.64,1) both',
        'fade-up': 'fadeUp 0.4s ease both',
      },
    },
  },
  plugins: [],
}
