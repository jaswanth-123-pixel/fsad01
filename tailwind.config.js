/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        earth: {
          50: '#faf5f0',
          100: '#f0e6d8',
          200: '#e0ccb0',
          300: '#d4b896',
          400: '#c49a6c',
          500: '#a67c52',
          600: '#8b6542',
          700: '#6f4e37',
          800: '#5a3d2b',
          900: '#4a3728',
        },
        cream: {
          50: '#fdfcfa',
          100: '#faf6ed',
          200: '#f5eed8',
          300: '#ede0be',
          400: '#e2cd9c',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
