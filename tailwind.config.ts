import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef1f7",
          100: "#d6deec",
          200: "#aebcd9",
          300: "#7f93bf",
          400: "#52699f",
          500: "#344c80",
          600: "#243766",
          700: "#1a2950",
          800: "#101a37",
          900: "#0a1126",
          950: "#060b18",
        },
        gold: {
          50: "#fdf8ec",
          100: "#f8ecc8",
          200: "#f0d791",
          300: "#e7c05c",
          400: "#dba934",
          500: "#c4901f",
          600: "#9c7117",
          700: "#765317",
          800: "#5a4017",
          900: "#3c2a0f",
        },
        emerald2: {
          400: "#34c9a3",
          500: "#1ba889",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "map-texture":
          "radial-gradient(circle at 20% 20%, rgba(220,180,90,0.08), transparent 40%), radial-gradient(circle at 80% 70%, rgba(220,180,90,0.06), transparent 45%)",
      },
    },
  },
  plugins: [],
};
export default config;
