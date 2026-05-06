/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
        accent: ["'Dancing Script'", "cursive"],
      },
      colors: {
        cream: { 50: "#fffdf7", 100: "#fef9ed", 200: "#fdf0d0" },
        blush: { 50: "#fdf4f7", 100: "#fce8f0", 200: "#f9d0e2", 300: "#f4a9c9", 400: "#ec76a8", 500: "#e04d8a" },
        lavender: { 50: "#f8f5ff", 100: "#f1ebff", 200: "#e4d9ff", 300: "#ccb8ff", 400: "#b08fff", 500: "#9363ff" },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: { "0%, 100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-20px)" } },
      },
      boxShadow: {
        cake: "0 20px 60px -10px rgba(244,63,94,0.25)",
        card: "0 8px 30px rgba(244,63,94,0.1)",
        "card-hover": "0 20px 50px rgba(244,63,94,0.2)",
      },
    },
  },
  plugins: [],
};
