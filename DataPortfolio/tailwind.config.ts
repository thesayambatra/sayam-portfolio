import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cyan:    { 400: "#22d3ee", 500: "#06b6d4" },
        emerald: { 400: "#34d399", 500: "#10b981" },
        violet:  { 400: "#a78bfa", 500: "#8b5cf6" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
