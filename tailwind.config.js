/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: '#00f2ff',
          orange: '#ff8c00',
          green: '#39ff14',
          purple: '#bc13fe',
          pink: '#ff00ff',
          yellow: '#ffff00',
          red: '#ff0033',
          white: '#ffffff',
        }
      }
    },
  },
  plugins: [],
}

