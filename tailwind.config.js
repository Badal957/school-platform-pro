/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        schoolPrimary: '#1E3A8A',   // Navy Blue
        schoolSecondary: '#D97706', // Deep Gold
        schoolBg: '#F8FAFC',        // Off-White background
        schoolText: '#475569',      // Slate Gray text
      },
      fontFamily: {
        serif: ['Merriweather', 'Playfair Display', 'serif'],
        sans: ['Inter', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}