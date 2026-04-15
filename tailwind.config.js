/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        stone: {
          DEFAULT: "#c8b99a",
          light: "#f5f2ed",
          dark: "#c9c3b8",
          bg: "rgba(184, 149, 107, 0.15)",
          "hover-bg": "rgba(184, 149, 107, 0.342)",
        },
        patina: {
          DEFAULT: "#b8956b",
          light: "#d4b896",
        },
        adriatic: {
          DEFAULT: "#1a3a4a",
          deep: "#0d1f28",
        },
        ink: {
          DEFAULT: "#2c251e",
          soft: "#3d3b38",
          old: "#604c30",
        },
        gold: {
          DEFAULT: "#b8933a",
          light: "#d4aa55",
        },
        parchment: "#f0e8d8",
        cream: "#faf6ef",
        muted: "#8a7d6b",
        "dark-bronze": "#604c30",
        dark: "#1a1612",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        sans: ["Montserrat", "sans-serif"],
        outfit: ["Outfit", "sans-serif"],
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        reveal: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      animation: {
        "rotate-glow": "rotateGlow 30s linear infinite",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        shimmer: "shimmer 1.5s infinite",
      },
      keyframes: {
        rotateGlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.6", transform: "scale(0.85)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
