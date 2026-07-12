import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f0f7f1", 100: "#dcecdf", 200: "#bbd9c1", 300: "#8ebf99",
          400: "#5c9e6c", 500: "#3d8250", 600: "#2c6740", 700: "#245335",
          800: "#1f422c", 900: "#183524", 950: "#0c1e14",
        },
        lime: { 400: "#a3e635", 500: "#84cc16", 600: "#65a30d" },
        charcoal: { 700: "#2d3230", 800: "#1f2321", 900: "#141614" },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { container: "1240px" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: { marquee: "marquee 28s linear infinite" },
    },
  },
  plugins: [],
};
export default config;
