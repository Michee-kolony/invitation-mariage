/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        ivory: '#fbf7f0',
        cream: '#fffdf9',
        champagne: { DEFAULT: '#f3e5cf', light: '#f8efe1', dark: '#e6d2b3' },
        gold: { light: '#dcc59a', DEFAULT: '#b8955a', dark: '#8a6a3c' },
        blush: { light: '#f6e4e0', DEFAULT: '#e9c9c4', dark: '#c98f87' },
        ink: { DEFAULT: '#4a3b32', soft: '#6f5d50' },
        sage: '#a9b59b',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
