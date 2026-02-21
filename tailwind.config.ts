import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#fafafa",
          muted: "#f5f5f5",
          elevated: "#ffffff",
        },
        border: {
          DEFAULT: "#e5e5e5",
          strong: "#d4d4d4",
        },
        foreground: {
          DEFAULT: "#0a0a0a",
          muted: "#737373",
          subtle: "#a3a3a3",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
