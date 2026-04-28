/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'sky-red': '#E8000E',
        'sky-dark': '#1a1a1a',
      },
      fontFamily: {
        display: ["'Bebas Neue'", 'sans-serif'],
        sans:    ["'Rajdhani'", 'sans-serif'],
        body:    ["'Barlow'", 'sans-serif'],
      },
    },
  },
  plugins: [],
}
