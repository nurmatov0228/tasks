import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        bg2: "rgb(var(--bg-2) / <alpha-value>)",

        surface: "rgb(var(--surface) / <alpha-value>)",
        surface2: "rgb(var(--surface-2) / <alpha-value>)",

        border: "rgb(var(--border) / <alpha-value>)",
        ring: "rgb(var(--ring) / <alpha-value>)",

        text: "rgb(var(--text) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",

        primary: "rgb(var(--primary) / <alpha-value>)",
        primary2: "rgb(var(--primary-2) / <alpha-value>)",

        danger: "rgb(var(--danger) / <alpha-value>)",
      },
      boxShadow: {
        soft: "0 1px 0 rgb(var(--shadow) / 0.05), 0 10px 30px rgb(var(--shadow) / 0.08)",
        card: "0 1px 0 rgb(var(--shadow) / 0.06), 0 12px 24px rgb(var(--shadow) / 0.06)",
        ring: "0 0 0 3px rgb(var(--ring) / 0.35)",
      },
      borderRadius: {
        xl: "14px",
        "2xl": "18px",
      },
    },
  },
  plugins: [],
} satisfies Config;
