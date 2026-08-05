import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        alabaster: {
          50: "#FFFFFF",
          100: "#FDFBF7",
          200: "#FBF9F5",
          300: "#F4EFF6",
          400: "#EAE5DC",
        },
        sand: {
          100: "#F5F2EC",
          200: "#EAE6DF",
          300: "#D8D2C7",
          400: "#BFB7A8",
          500: "#A39A88",
        },
        charcoal: {
          500: "#4A4741",
          700: "#2D2B26",
          800: "#1C1B18",
          900: "#121110",
          950: "#0A0A09",
        },
        gold: {
          100: "#F9F5EC",
          200: "#ECE1C9",
          300: "#D8C59A",
          400: "#C5A059",
          500: "#B89346",
          600: "#987532",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Inter", "Montserrat", "sans-serif"],
      },
      letterSpacing: {
        widest: ".25em",
        ultra: ".35em",
      },
      boxShadow: {
        luxury: "0 20px 50px -15px rgba(28, 27, 24, 0.08)",
        modal: "0 35px 80px -20px rgba(0, 0, 0, 0.25)",
      },
    },
  },
  plugins: [],
};
export default config;
