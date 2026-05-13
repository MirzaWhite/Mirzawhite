import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0B0B0B",
        charcoal: "#111111",
        porcelain: "#F5F5F5",
        resonance: "#D4AF37",
        muted: "#7A7A7A"
      },
      fontFamily: {
        display: ["var(--font-bebas)", "Bebas Neue", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "sans-serif"]
      },
      boxShadow: {
        gold: "0 0 60px rgba(212,175,55,0.18)",
        cinematic: "0 24px 120px rgba(0,0,0,0.75)"
      },
      backgroundImage: {
        vignette: "radial-gradient(circle at 50% 35%, rgba(245,245,245,0.08), transparent 36%), radial-gradient(circle at 50% 110%, rgba(212,175,55,0.12), transparent 32%)"
      }
    }
  },
  plugins: []
};

export default config;
