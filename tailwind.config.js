/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FFEFDF',
        coral: '#DA3C41',
        beige: '#FFDDA4',
        mint: '#F5FFFA',
        darkGreen: '#013927',
      },
      fontFamily: {
        'title': ['Playfair Display', 'serif'],
        'script': ['Great Vibes', 'cursive'],
        'body': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
