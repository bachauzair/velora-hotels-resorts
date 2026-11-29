import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        velora: {
          green: {
            DEFAULT: "#183B35",
            900: "#0F2622",
            800: "#183B35",
            700: "#214C44",
            600: "#28554A",
            500: "#387063",
            400: "#508D7F",
            100: "#E2ECE9",
            50: "#F0F5F4",
          },
          gold: {
            DEFAULT: "#C5A46D",
            light: "#E3CEAA",
            dark: "#A3824A",
            hover: "#B6955D",
          },
          ivory: "#F8F6F0",
          beige: "#E9E2D5",
          charcoal: "#292D2B",
          muted: "#777B75",
          border: "#E8E4DB",
          surface: "#FFFFFF",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 20px 40px -15px rgba(24, 59, 53, 0.08)",
        "luxury-lg": "0 25px 50px -12px rgba(24, 59, 53, 0.15)",
        gold: "0 8px 24px -4px rgba(197, 164, 109, 0.25)",
      },
    },
  },
  plugins: [],
};
export default config;

