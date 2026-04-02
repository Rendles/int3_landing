import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        surface: "var(--surface)",
        "surface-strong": "var(--surface-strong)",
        "surface-soft": "var(--surface-soft)",
        border: "var(--border)",
        text: "var(--text-primary)",
        muted: "var(--text-secondary)",
        accent: "var(--accent)",
        accentSoft: "var(--accent-soft)",
        accentAlt: "var(--accent-alt)",
        success: "var(--success)",
        warning: "var(--warning)",
        danger: "var(--danger)"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.04), 0 20px 80px rgba(28, 97, 255, 0.18)",
        panel: "0 18px 50px rgba(0, 0, 0, 0.35)"
      },
      backgroundImage: {
        "mesh-radial":
          "radial-gradient(circle at top, rgba(89, 135, 255, 0.18), transparent 32%), radial-gradient(circle at 80% 15%, rgba(77, 203, 255, 0.12), transparent 24%), radial-gradient(circle at 50% 100%, rgba(90, 107, 255, 0.12), transparent 30%)"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      maxWidth: {
        "8xl": "88rem"
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.04)" }
        }
      },
      animation: {
        "pulse-glow": "pulseGlow 2.8s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
