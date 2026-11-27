/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Manrope", "sans-serif"],
      },
      colors: {
        ink: "#172033",
        muted: "#788197",
        brand: "#6558e8",
        canvas: "#f6f7fb",
      },
      boxShadow: {
        card: "0 10px 35px rgba(30, 41, 59, .055)",
      },
    },
  },
  plugins: [],
};
