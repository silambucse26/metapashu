/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          light: "#fafaf9",
          DEFAULT: "#f5f5f2",
          dark: "#e7e7e2",
        },
        emerald: {
          light: "#34d399",
          DEFAULT: "#059669",
          dark: "#064e3b",
        },
        teal: {
          light: "#2dd4bf",
          DEFAULT: "#0d9488",
          dark: "#115e59",
        },
        gold: {
          light: "#fbbf24",
          DEFAULT: "#d97706",
          dark: "#78350f",
        },
        navy: {
          light: "#1e293b",
          DEFAULT: "#0f172a",
          dark: "#020617",
        }
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      },
      backdropBlur: {
        glass: "20px"
      }
    },
  },
  plugins: [],
}
