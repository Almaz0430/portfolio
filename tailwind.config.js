/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A0A0B",
          deep: "#050506",
          800: "#101013",
          700: "#16161A",
          600: "#1C1C22",
          500: "#22222A",
        },
        bone: {
          DEFAULT: "#F5F2EC",
          50: "#FAF9F5",
          100: "#F5F2EC",
          200: "#E8E4DA",
          300: "#A8A29E",
          400: "#78716C",
          500: "#57534E",
        },
        gold: {
          DEFAULT: "#D4A574",
          400: "#E5C088",
          500: "#D4A574",
          600: "#A8814D",
        },
      },
      fontFamily: {
        display: ["Archivo", "system-ui", "sans-serif"],
        sans: ["Space Grotesk", "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.05em",
        ultra: "-0.07em",
      },
      animation: {
        "aurora-1": "aurora-1 18s ease-in-out infinite",
        "aurora-2": "aurora-2 22s ease-in-out infinite",
        "aurora-3": "aurora-3 26s ease-in-out infinite",
        "grain": "grain 8s steps(10) infinite",
        "marquee": "marquee 30s linear infinite",
        "blink": "blink 1.2s ease-in-out infinite",
        "scroll-hint": "scroll-hint 2.2s ease-in-out infinite",
      },
      keyframes: {
        "aurora-1": {
          "0%, 100%": { transform: "translate(-10%, -10%) scale(1)" },
          "50%": { transform: "translate(20%, 15%) scale(1.3)" },
        },
        "aurora-2": {
          "0%, 100%": { transform: "translate(10%, 10%) scale(1.1)" },
          "50%": { transform: "translate(-15%, -20%) scale(0.9)" },
        },
        "aurora-3": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-25%, 25%) scale(1.4)" },
        },
        "grain": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-5%, -5%)" },
          "30%": { transform: "translate(3%, -10%)" },
          "50%": { transform: "translate(-8%, 5%)" },
          "70%": { transform: "translate(8%, 2%)" },
          "90%": { transform: "translate(-3%, 8%)" },
        },
        "marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.2" },
        },
        "scroll-hint": {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.6" },
          "50%": { transform: "translateY(12px)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
