/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        "plain-light": ["DM Sans", "sans-serif"],
        plain: ["DM Sans", "sans-serif"],
        "silk-light": ["Cormorant Garamond", "serif"],
        silk: ["Cormorant Garamond", "serif"],
      },
      animation: {
        spotlight: "spotlight 2s ease .75s 1 forwards",
        shimmer: "shimmer 2s linear infinite",
        aurora: "aurora 60s linear infinite",
        "scroll-left": "scroll-left 40s linear infinite",
        "scroll-right": "scroll-right 40s linear infinite",
        "scroll-left-slow": "scroll-left 60s linear infinite",
      },
      keyframes: {
        spotlight: {
          "0%": {
            opacity: 0,
            transform: "translate(-72%, -62%) scale(0.5)",
          },
          "100%": {
            opacity: 1,
            transform: "translate(-50%,-40%) scale(1)",
          },
        },
        shimmer: {
          from: {
            backgroundPosition: "0 0",
          },
          to: {
            backgroundPosition: "-200% 0",
          },
        },
        aurora: {
          from: {
            backgroundPosition: "50% 50%, 50% 50%",
          },
          to: {
            backgroundPosition: "350% 50%, 350% 50%",
          },
        },
        "scroll-left": {
          "0%": {
            transform: "translateX(0)",
          },
          "100%": {
            transform: "translateX(-50%)",
          },
        },
        "scroll-right": {
          "0%": {
            transform: "translateX(-50%)",
          },
          "100%": {
            transform: "translateX(0)",
          },
        },
      },
      backgroundImage: {
        "grid-white":
          "linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)",
        "grid-black":
          "linear-gradient(to right, rgba(0, 0, 0, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 0, 0, 0.1) 1px, transparent 1px)",
        "grid-small-white":
          "linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)",
        "grid-small-black":
          "linear-gradient(to right, rgba(0, 0, 0, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 0, 0, 0.1) 1px, transparent 1px)",
        "dot-white":
          "radial-gradient(circle, rgba(255, 255, 255, 0.15) 1px, transparent 1px)",
        "dot-black":
          "radial-gradient(circle, rgba(0, 0, 0, 0.15) 1px, transparent 1px)",
        "gradient-radial":
          "radial-gradient(ellipse at center, var(--tw-gradient-stops))",
        "dot-thick-neutral-300":
          "radial-gradient(circle, #d4d4d8 1px, transparent 1px)",
        "dot-thick-neutral-800":
          "radial-gradient(circle, #404040 1px, transparent 1px)",
        "dot-thick-indigo-500":
          "radial-gradient(circle, #6366f1 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
        "grid-small": "20px 20px",
        dot: "20px 20px",
        dot: "20px 20px",
      },
    },
  },
  plugins: [],
};
