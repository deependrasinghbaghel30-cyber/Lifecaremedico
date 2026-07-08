import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pine: "rgb(var(--color-pine) / <alpha-value>)",
        pineDark: "rgb(var(--color-pine-dark) / <alpha-value>)",
        mint: "rgb(var(--color-mint) / <alpha-value>)",
        mintLine: "rgb(var(--color-mint-line) / <alpha-value>)",
        amber: "rgb(var(--color-amber) / <alpha-value>)",
        amberDark: "rgb(var(--color-amber-dark) / <alpha-value>)",
        ink: "#152321",
        inkSoft: "#4B5D59",
        paper: "#FBFAF7",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
