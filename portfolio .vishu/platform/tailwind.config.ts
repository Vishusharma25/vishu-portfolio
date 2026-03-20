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
        background: "#020813",
        surface: "#0e1526",
        border: "#1e293b",
        primary: "#8b5cf6",
        secondary: "#06b6d4",
      },
    },
  },
  plugins: [],
};
export default config;
