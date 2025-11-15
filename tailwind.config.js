/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        ghibliBlue: '#3b82f6',
        ghibliPink: '#f472b6',
        ghibliGold: '#f59e0b',
      },
      backgroundImage: {
        'ghibli-grad': 'linear-gradient(135deg,#fdf2f8 0%, #eef2ff 40%, #fefce8 100%)',
      },
    },
  },
  plugins: [],
};

