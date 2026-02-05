/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Oswald', 'sans-serif'],
        accent: ['Archivo Black', 'sans-serif'],
        biker: ['Archivo Black', 'sans-serif'],
      },
      backgroundImage: {
        'mesh': "radial-gradient(at 0% 0%, hsla(38, 92%, 50%, 0.15) 0, transparent 50%), radial-gradient(at 50% 0%, hsla(0, 0%, 40%, 0.2) 0, transparent 50%), radial-gradient(at 100% 0%, hsla(38, 92%, 50%, 0.15) 0, transparent 50%)",
      }
    },
  },
  plugins: [],
}