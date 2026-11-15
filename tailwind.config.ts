import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        forest: {
          DEFAULT: "#173B2E",
          50: "#f2f7f4",
          100: "#e0ede6",
          200: "#c3dcce",
          300: "#99c3ad",
          400: "#6aa386",
          500: "#478667",
          600: "#346b51",
          700: "#285B43",
          800: "#244738",
          900: "#173B2E",
          950: "#0c2019",
        },
        sage: {
          DEFAULT: "#A7B99A",
          50: "#f6f8f5",
          100: "#eaf0e8",
          200: "#d6e2d2",
          300: "#bcccb4",
          400: "#A7B99A",
          500: "#899f7c",
          600: "#6c8060",
          700: "#55654c",
          800: "#45513f",
          900: "#3b4437",
        },
        ivory: {
          DEFAULT: "#F7F5ED",
          50: "#ffffff",
          100: "#faf9f6",
          200: "#F7F5ED",
          300: "#ede8d8",
          400: "#ded5bd",
          500: "#cdbe9e",
        },
        gold: {
          DEFAULT: "#C4A46B",
          50: "#faf7f0",
          100: "#f3eddc",
          200: "#e6dab9",
          300: "#d6c291",
          400: "#C4A46B",
          500: "#b38f53",
          600: "#9c7641",
          700: "#7c5c35",
        },
        charcoal: {
          DEFAULT: "#242923",
          50: "#f5f6f5",
          100: "#e6e7e6",
          200: "#cfd1cf",
          300: "#adb1ad",
          400: "#838983",
          500: "#656c65",
          600: "#4f554f",
          700: "#404540",
          800: "#353935",
          900: "#242923",
          950: "#131613",
        },
        primary: {
          DEFAULT: "#173B2E",
          foreground: "#F7F5ED",
        },
        secondary: {
          DEFAULT: "#285B43",
          foreground: "#F7F5ED",
        },
        accent: {
          DEFAULT: "#C4A46B",
          foreground: "#173B2E",
        },
        muted: {
          DEFAULT: "#F0EFE9",
          foreground: "#656c65",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#242923",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "float-gentle": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-8px) rotate(1.5deg)" },
        },
        "pulse-subtle": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
      },
      animation: {
        "float-gentle": "float-gentle 6s ease-in-out infinite",
        "pulse-subtle": "pulse-subtle 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

