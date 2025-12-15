/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{vue,ts,js,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#12d6ff",
          light: "#4ae2ff",
          dark: "#0f9ec0",
        },
        surface: {
          50: "#0b0f17",
          100: "#0f141e",
          200: "#141a27",
          300: "#1b2333",
          400: "#212b3d",
        },
        accent: {
          success: "#3de1a0",
          warning: "#ffce4a",
          danger: "#ff5c5c",
        },
      },
      boxShadow: {
        glow: "0 0 25px rgba(18, 214, 255, 0.35)",
      },
      fontFamily: {
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      animation: {
        shimmer: "shimmer 1.2s linear infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
    },
  },
  plugins: [],
};

