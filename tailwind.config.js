/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        cinema: ['"Cinzel"', 'serif'],
        comic: ['"Bangers"', 'cursive'],
        spidey: ['"Patrick Hand"', 'cursive'],
        retro: ['"Libre Baskerville"', 'Georgia', 'serif'],
        handwritten: ['"Caveat"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      colors: {
        cinema: {
          void: '#050811',
          twilight: '#0B162C',
          dusk: '#1A2744',
          amber: '#F59E0B',
          sunset: '#EA580C',
        },
      },
    },
  },
  plugins: [],
};
