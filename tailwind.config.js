/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    screens: {
      md: { max: "1315px" },
      // => @media (max-width: 900px) { ... }

      extend: {
        keyframes: {},
      },
    },
  },
  plugins: [require("tailwindcss-patterns")],
};
