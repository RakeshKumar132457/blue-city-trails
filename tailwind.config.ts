import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        indigo: {
          deep: "#0F294A",
          royal: "#1B4D89",
          sky: "#3B76B8",
          mist: "#EBF2FA",
        },
        sandstone: {
          50: "#FAF6F0",
          100: "#F3ECE0",
          200: "#E5D8C5",
          300: "#C9B396",
        },
        marigold: {
          DEFAULT: "#C87D20",
          light: "#E8B059",
          soft: "#FDF4E4",
        },
        ink: {
          DEFAULT: "#161B26",
          muted: "#4F5969",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 14px 36px -16px rgba(15, 41, 74, 0.16)",
        elevated: "0 24px 60px -20px rgba(15, 41, 74, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
