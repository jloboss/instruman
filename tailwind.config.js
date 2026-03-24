/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff8f1',
          100: '#d9efdd',
          200: '#b6dfbf',
          300: '#87c997',
          400: '#54b848',
          500: '#2f8f3a',
          600: '#23712d',
          700: '#1d5925',
          800: '#194720',
          900: '#173b1c'
        },
        navy: {
          50: '#eef4fb',
          100: '#dbe8f5',
          200: '#bfd5eb',
          300: '#93b7dc',
          400: '#6192c9',
          500: '#3f73b3',
          600: '#2f5a95',
          700: '#274978',
          800: '#233f63',
          900: '#0b2f57'
        }
      },
      boxShadow: {
        soft: '0 20px 60px rgba(11,47,87,.12)',
        glow: '0 18px 50px rgba(47,143,58,.18)'
      }
    },
  },
  plugins: [],
}
