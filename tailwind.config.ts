import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FDF9F3",
        cream: "#FAF4EA",
        brand: {
          navy: "#0B1D33",
          "navy-light": "#132D4A",
          gold: "#A6894A",
          "gold-light": "#B89A5E",
          cream: "#FDF9F3",
        },
        charcoal: {
          DEFAULT: "#1E1E1E",
          soft: "#2A2A2A",
          light: "#3A3A3A",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E5C766",
          dark: "#B8941F",
        },
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(30, 30, 30, 0.08)",
        card: "0 8px 30px -6px rgba(30, 30, 30, 0.12)",
        gold: "0 8px 24px -6px rgba(212, 175, 55, 0.45)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      maxWidth: {
        container: "1280px",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        kenburns: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.6s ease-out both",
        kenburns: "kenburns 8s ease-out alternate infinite",
      },
    },
  },
  plugins: [],
};

export default config;
