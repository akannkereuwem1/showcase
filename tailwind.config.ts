import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0d1410",
          2: "#111a14",
          3: "#162019",
          card: "#1a261e",
          hover: "#1f2e22",
        },
        green: {
          dim: "#2d5a3d",
          DEFAULT: "#3d7a52",
          mid: "#4e9966",
          bright: "#5cb87a",
          glow: "#6fcf8c",
        },
        border: {
          DEFAULT: "#253329",
          mid: "#2e4035",
        },
        text: {
          muted: "#5a7a63",
          dim: "#7a9b82",
          mid: "#a8c4ae",
          DEFAULT: "#d4e8d8",
          bright: "#eaf5ec",
        },
      },
      fontFamily: {
        display: ["Syne", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },
      maxWidth: {
        container: "1100px",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        blink: "blink 1s step-end infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
