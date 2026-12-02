import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        line: "var(--line)",
        orange: "var(--orange)",
        "orange-2": "var(--orange-2)",
        steel: "var(--steel)",
        amber: "var(--amber)",
        text: "var(--text)",
        muted: "var(--muted)",
        rust: "var(--rust)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        "orange-gradient": "linear-gradient(90deg, var(--orange) 0%, var(--amber) 100%)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,106,26,0.35), 0 0 32px rgba(255,106,26,0.25)",
        "glow-steel": "0 0 0 1px rgba(79,140,255,0.35), 0 0 32px rgba(79,140,255,0.2)",
      },
      clipPath: {
        chamfer: "polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)",
      },
      keyframes: {
        blink: {
          "0%, 50%": { opacity: "1" },
          "51%, 100%": { opacity: "0" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.8" },
          "100%": { transform: "scale(1.9)", opacity: "0" },
        },
        dot: {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.4" },
          "50%": { transform: "translateY(-3px)", opacity: "1" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        "pulse-ring": "pulseRing 1.8s cubic-bezier(0.4,0,0.6,1) infinite",
        dot: "dot 1.2s ease-in-out infinite",
      },
      transitionTimingFunction: {
        forge: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
