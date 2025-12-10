/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Comic Relief', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#A571EC',
          50: '#F5F0FC',
          100: '#E9DCF8',
          200: '#D3B9F1',
          300: '#BD96EA',
          400: '#A773E3',
          500: '#A571EC',
          600: '#8B4DD9',
          700: '#6B3AA6',
          800: '#4B2873',
          900: '#2B1640',
        },
        secondary: {
          DEFAULT: '#FFC100',
          50: '#FFF9E6',
          100: '#FFF2CC',
          200: '#FFE599',
          300: '#FFD866',
          400: '#FFCB33',
          500: '#FFC100',
          600: '#CC9A00',
          700: '#997300',
          800: '#664D00',
          900: '#332600',
        },
      },
    },
  },
  plugins: [],
};


