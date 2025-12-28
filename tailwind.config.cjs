/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f3e8ff",
          100: "#e0d0ff",
          200: "#c9a7ff",
          300: "#b181ff",
          400: "#9a5aff",
          500: "#7b3bff",
          600: "#612ee0",
          700: "#4a24b3",
          800: "#341a80",
          900: "#20104d",
        },
      },
      boxShadow: {
        "card-soft": "0 24px 60px rgba(79, 70, 229, 0.25)",
      },
      fontFamily: {
        sans: ["system-ui", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

