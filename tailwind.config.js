/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: '#4F46E5', // A primary brand color (indigo-600)
        accent: '#EC4899', // A vibrant accent color (pink-500)
        primary: '#1E293B', // A dark slate blue for primary text/backgrounds (slate-800)
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}