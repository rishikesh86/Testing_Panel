// tailwind.config.js
/** @type {import('tailwindcss').Config} */

module.exports = {
  important: true,
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx,html}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Poppins", "ui-sans-serif", "system-ui"],
      },
      colors: {
        primary: {
          DEFAULT: "#22333B",
          light: "#3A4C57",
          red: "#fecaca",
          yellow: "#ffb112",
          blue: "#03c3ec",
          green: "#16a34a",
          gray: "#e5e7eb",
        },
        secondary: {
          DEFAULT: "#6366f1",
        },
        "base-100": "#F9F8F6",
      },
      gridTemplateColumns: {
        16: "repeat(16, minmax(0, 1fr))",
      },
      gridColumn: {
        "span-16": "span 16 / span 16",
      },
    },
  },
  darkMode: "class",
  plugins: [],
};
