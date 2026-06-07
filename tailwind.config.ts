import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#1B5E20", light: "#2E7D32", dark: "#0d3b12" },
        secondary: { DEFAULT: "#388E3C" },
        accent: { DEFAULT: "#D4A373", light: "#E8C99A", dark: "#c8974a" },
        dark: { DEFAULT: "#111827", card: "#1a2332", deeper: "#0a0f1a" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-20px) rotate(5deg)" },
          "66%": { transform: "translateY(-10px) rotate(-3deg)" },
        },
        bounceY: {
          "0%,100%": { transform: "translateX(-50%) translateY(0)" },
          "50%": { transform: "translateX(-50%) translateY(-8px)" },
        },
        pulseGlowGreen: {
          "0%,100%": { boxShadow: "0 8px 40px rgba(37,211,102,0.4)" },
          "50%": { boxShadow: "0 8px 60px rgba(37,211,102,0.8)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(40px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(60px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        "bounce-y": "bounceY 2s ease-in-out infinite",
        "pulse-green": "pulseGlowGreen 2s ease-in-out infinite",
        "fade-up": "fadeUp 0.8s ease forwards",
        "slide-in-right": "slideInRight 1s ease 0.3s forwards",
      },
    },
  },
  plugins: [],
};

export default config;
