/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        brand: {
          50: "#FBF5EE",
          100: "#F6EAD6",
          200: "#EBD0A4",
          300: "#DFB272",
          400: "#C99148",
          500: "#B8860B",
          600: "#9A6A09",
          700: "#7A4F06",
          800: "#5D3A1A",
          900: "#3E2510",
          950: "#2A1A0B",
        },
        wine: {
          50: "#FBF0EC",
          100: "#F5D9CF",
          200: "#E8AB97",
          300: "#D77A5D",
          400: "#C45839",
          500: "#8B2500",
          600: "#732000",
          700: "#5B1900",
          800: "#441200",
          900: "#2E0D00",
        },
        clay: {
          50: "#FAF6F1",
          100: "#F2E8DA",
          200: "#E4D0B3",
          300: "#D2B387",
          400: "#BE935B",
          500: "#A97A42",
          600: "#8D6234",
          700: "#714C29",
          800: "#5A3B21",
          900: "#4A301C",
        },
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', "Georgia", "serif"],
        sans: ['"Noto Sans SC"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        "warm-sm": "0 1px 2px 0 rgba(93, 58, 26, 0.08)",
        "warm-md": "0 4px 8px -2px rgba(93, 58, 26, 0.12)",
        "warm-lg": "0 10px 20px -5px rgba(93, 58, 26, 0.15)",
        "gold": "0 4px 14px -2px rgba(184, 134, 11, 0.35)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          "0%": { opacity: "0", transform: "translateX(-8px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "pulse-warm": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.25s ease-out",
        "slide-in": "slide-in 0.3s ease-out",
        "pulse-warm": "pulse-warm 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
