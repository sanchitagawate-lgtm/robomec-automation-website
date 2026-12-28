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
        navy: {
          950: "#0A1526",
          900: "#0E1F38",
          800: "#142B4D",
          700: "#1D4983",
          600: "#285EA3",
          50: "#F0F5FA",
        },
        graphite: {
          950: "#101417",
          900: "#15191B",
          800: "#1E2326",
          600: "#4A545A",
          500: "#566066",
          400: "#7E8990",
          300: "#B7C0C3",
          200: "#D3D8DA",
          100: "#E8EBEC",
          50: "#F4F6F8",
        },
        bronze: {
          700: "#7E5116",
          600: "#9A661C",
          500: "#B87B24",
          400: "#D7A659",
          100: "#F6ECE0",
          50: "#FBF7F0",
        },
        teal: {
          600: "#00897B",
          500: "#00A896",
          400: "#00C1A3",
        },
      },
      fontFamily: {
        display: ["var(--font-manrope)", "system-ui", "sans-serif"],
        sans: ["var(--font-ibm-plex)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        container: "1280px",
      },
      boxShadow: {
        subtle: "0 1px 2px rgba(14, 31, 56, 0.04), 0 8px 24px -12px rgba(14, 31, 56, 0.08)",
        elevated: "0 20px 50px -20px rgba(14, 31, 56, 0.18)",
        nav: "0 8px 30px -12px rgba(14, 31, 56, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
