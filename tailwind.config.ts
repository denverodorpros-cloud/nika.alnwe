import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B0F14",
        foreground: "#E8EEF7",
        muted: "#9FB0C7",
        line: "rgba(159, 176, 199, 0.16)",
        panel: "rgba(15, 23, 34, 0.72)",
        "panel-strong": "rgba(18, 29, 44, 0.92)",
        accent: "#7AB8FF",
        accent2: "#9B8CFF",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(122, 184, 255, 0.16), 0 20px 60px rgba(50, 88, 180, 0.18)",
        soft: "0 18px 50px rgba(0, 0, 0, 0.28)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      backgroundImage: {
        "accent-gradient": "linear-gradient(135deg, rgba(122,184,255,0.95), rgba(155,140,255,0.85))",
        "hero-grid":
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
