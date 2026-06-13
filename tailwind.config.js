/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,mdx}",
    "./components/**/*.{js,jsx,mdx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep shrine emerald
        emerald: {
          50: "#eef6f1",
          100: "#d3e7db",
          200: "#9fc8b1",
          300: "#5f9a7c",
          400: "#2f6e52",
          500: "#14503a",
          600: "#0d4636",
          700: "#0a3a2c",
          800: "#072c21",
          900: "#051f18",
          950: "#03130e",
        },
        // Shrine gold
        gold: {
          100: "#f6ecca",
          200: "#ecdba0",
          300: "#e3c879",
          400: "#d8b457",
          500: "#c9a227",
          600: "#a9851a",
          700: "#856713",
          800: "#604a10",
        },
        ivory: {
          DEFAULT: "#f7f2e8",
          50: "#fbf8f1",
          100: "#f7f2e8",
          200: "#efe6d3",
        },
        ink: {
          DEFAULT: "#0a0f0d",
          700: "#10201a",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 50px -20px rgba(5, 31, 24, 0.45)",
        gold: "0 0 0 1px rgba(201,162,39,0.35), 0 22px 60px -28px rgba(201,162,39,0.55)",
        frame: "inset 0 0 0 1px rgba(201,162,39,0.4)",
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #e3c879 0%, #c9a227 45%, #a9851a 100%)",
        "emerald-veil":
          "radial-gradient(120% 120% at 50% 0%, #0a3a2c 0%, #072c21 45%, #03130e 100%)",
      },
      keyframes: {
        "slow-zoom": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.12)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "slow-zoom": "slow-zoom 24s ease-in-out infinite alternate",
        shimmer: "shimmer 3.5s linear infinite",
        float: "float 7s ease-in-out infinite",
        "fade-in": "fade-in 1s ease forwards",
      },
    },
  },
  plugins: [],
};
