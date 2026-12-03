/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Legacy / Admin panel tokens (Crimson Red + Obsidian aligned)
        base: "#050506",
        surface: "#0B0C10",
        elevated: "#12141B",
        line: "#232530",
        ink: "#F4F5F7",
        muted: "#8D93A5",
        mint: "#FF1E38",
        amber: "#E8B75C",
        violet: "#9D8CFF",
        rose: "#FF334B",
        // Crimson + Cyber Blue Portfolio Tokens
        obsidian: "#050506",
        crimson: {
          DEFAULT: "#FF1E38",
          bright: "#FF3B52",
          surface: "#E61932",
          deep: "#A80E22",
          glow: "rgba(255, 30, 56, 0.42)",
        },
        cobalt: {
          DEFAULT: "#3B82F6",
          bright: "#38BDF8",
          surface: "#2563EB",
          deep: "#1E3A8A",
          glow: "rgba(59, 130, 246, 0.42)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Space Grotesk", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        panel: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 24px 48px -20px rgba(0,0,0,0.75)",
        crimson: "0 0 34px -6px rgba(255, 30, 56, 0.5)",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        eq1: {
          "0%, 100%": { height: "4px" },
          "50%": { height: "14px" },
        },
        eq2: {
          "0%, 100%": { height: "12px" },
          "50%": { height: "5px" },
        },
        eq3: {
          "0%, 100%": { height: "7px" },
          "50%": { height: "15px" },
        },
      },
      animation: {
        blink: "blink 1s steps(1) infinite",
        rise: "rise 0.5s ease-out both",
        eq1: "eq1 0.8s ease-in-out infinite",
        eq2: "eq2 0.65s ease-in-out infinite",
        eq3: "eq3 0.95s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
