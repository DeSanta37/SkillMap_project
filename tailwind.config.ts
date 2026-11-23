import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "420px",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        floatWaveA: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        floatWaveB: {
          "0%, 100%": { transform: "translateY(-4px)" },
          "45%": { transform: "translateY(8px)" },
        },
        floatWaveC: {
          "0%, 100%": { transform: "translateY(3px)" },
          "55%": { transform: "translateY(-9px)" },
        },
        popScale: {
          "0%": { opacity: "0", transform: "scale(0.82)" },
          "70%": { opacity: "1", transform: "scale(1.04)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(37, 99, 235, 0.35)" },
          "50%": { boxShadow: "0 0 0 18px rgba(37, 99, 235, 0)" },
        }
      },
      animation: {
        "fade-in-up": "fadeInUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 0.3s ease-out forwards",
        "slide-in-right": "slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "float-a": "floatWaveA 4.3s ease-in-out infinite",
        "float-b": "floatWaveB 5.4s ease-in-out 0.6s infinite",
        "float-c": "floatWaveC 4.8s ease-in-out 1.2s infinite",
        "pop-scale": "popScale 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "pulse-glow": "pulseGlow 2.2s infinite",
      },
    },
  },
  plugins: [],
};
export default config;

