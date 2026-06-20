/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#9b87f5",
        primaryHover: "#7c3aed",
        secondary: "#ede9fe",
        accent: "#f472b6",
        dark: "#2e1065",
      },
      boxShadow: {
        game: "0 10px 0 0 rgba(0,0,0,0.1)",
        glow: "0 0 20px rgba(155, 135, 245, 0.5)",
      },
      fontFamily: {
        sans: ['"Patrick Hand"', "cursive"],
      },
    },
  },
  plugins: [],
}
