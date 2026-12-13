import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1a73e8",
        secondary: "#34a853",
        accent: "#ff5722",
        background: "#f5f7fa",
        card: "#ffffff",
        text: "#202124",
        muted: "#5f6368",
      },
    },
  },
  plugins: [],
} satisfies Config;