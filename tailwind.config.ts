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
        accent: "#fbbc05",
        dark: "#272727",
        light: "#f5f5f5",
      },
    },
  },
  plugins: [],
} satisfies Config;