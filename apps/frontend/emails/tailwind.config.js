/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        instagram: {
          pink: "#E1306C",
          purple: "#C13584",
          orange: "#F77737",
          yellow: "#FCAF45",
        },
      },
      backgroundImage: {
        "instagram-gradient":
          "linear-gradient(to right, #FCAF45, #F77737, #E1306C, #C13584)",
      },
    },
  },
  plugins: [],
};