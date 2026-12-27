/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        rose: { 50: "#fff0f7", 100: "#ffdcec", 200: "#ffbdda", 300: "#ff8fc1", 400: "#d6246e", 500: "#b5165a" },
        plum: { 200: "#dcc6ec", 700: "#5b3566", 800: "#43184f", 900: "#2b1033" },
        lavender: { 100: "#f0e8ff", 200: "#dfd0ff", 300: "#b99cff", 500: "#7440e0" }
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        sans: ["Nunito", "Arial", "sans-serif"],
        urdu: ["Noto Nastaliq Urdu", "serif"]
      },
      boxShadow: {
        soft: "0 16px 45px rgba(94, 59, 83, 0.10)"
      }
    }
  },
  plugins: [],
};
