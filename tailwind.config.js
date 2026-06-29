/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0F17",
        wall: "#07101A",
        cell: "#F2F7FF",
        gridline: "#5E768F",
        start: "#58D26E",
        end: "#EF3E36",
        visited: "#246BFE",
        frontier: "#18D7FF",
        path: "#FFD84D",
      },
      fontFamily: {
        display: ["Orbitron", "Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 22px rgba(66, 153, 225, 0.32)",
        green: "0 0 18px rgba(88, 210, 110, 0.55)",
      },
    },
  },
  plugins: [],
};
