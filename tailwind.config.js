/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      colors: {
        'white': '#FFFFFF',
        'black': '#1F2128',
        'gray-main': '#CDCDCD',
        'blue-press': '#5087F8',
        'blue': '#2469F6',
        'orange': '#FFCE22',
        'text-gray': '#878787',
        'gray-active': '#EEEEEE',
        'gray-light': '#BDBDBD',
        'gray-lighter': '#E3E3E3',
        'purple': '#9747FF',
        'yellow-light': '#FFD84D',
      },
    },
  },
  plugins: [],
}

