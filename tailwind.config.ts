import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#006a33",
        "primary-dim": "#005c2b",
        "primary-container": "#3fff8b",
        "primary-fixed-dim": "#24f07e",
        "on-primary": "#cdffd3",
        "on-primary-container": "#005d2c",
        "on-primary-fixed": "#004820",
        secondary: "#006945",
        "secondary-dim": "#005c3c",
        "secondary-container": "#74fbbb",
        "on-secondary": "#c9ffde",
        "on-secondary-container": "#005e3d",
        tertiary: "#006575",
        "tertiary-container": "#00dcfd",
        "on-tertiary": "#dcf7ff",
        surface: "#f6f6f6",
        "surface-dim": "#d3d5d5",
        "surface-bright": "#f6f6f6",
        "surface-container": "#e7e8e8",
        "surface-container-low": "#f0f1f1",
        "surface-container-lowest": "#ffffff",
        "surface-container-high": "#e1e3e3",
        "surface-container-highest": "#dbdddd",
        "surface-variant": "#dbdddd",
        "on-surface": "#2d2f2f",
        "on-surface-variant": "#5a5c5c",
        "on-background": "#2d2f2f",
        background: "#f6f6f6",
        outline: "#767777",
        "outline-variant": "#acadad",
        error: "#b31b25",
        "error-dim": "#9f0519",
        "error-container": "#fb5151",
        "on-error": "#ffefee",
        "on-error-container": "#570008",
        "inverse-surface": "#0c0f0f",
        "inverse-primary": "#3fff8b",
        "inverse-on-surface": "#9c9d9d",
      },
      fontFamily: {
        headline: ["JetBrains Mono", "monospace"],
        body: ["Plus Jakarta Sans", "sans-serif"],
        label: ["Plus Jakarta Sans", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
      keyframes: {
        "slide-in-right": {
          "0%": { transform: "translateX(100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        "slide-out-right": {
          "0%": { transform: "translateX(0)", opacity: "1" },
          "100%": { transform: "translateX(100%)", opacity: "0" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        pulse_glow: {
          "0%, 100%": { boxShadow: "0 0 8px rgba(0, 230, 118, 0.3)" },
          "50%": { boxShadow: "0 0 20px rgba(0, 230, 118, 0.6)" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-4px)" },
          "75%": { transform: "translateX(4px)" },
        },
      },
      animation: {
        "slide-in-right": "slide-in-right 0.3s ease-out",
        "slide-out-right": "slide-out-right 0.3s ease-in",
        "fade-in": "fade-in 0.3s ease-out",
        "scale-in": "scale-in 0.2s ease-out",
        pulse_glow: "pulse_glow 2s ease-in-out infinite",
        shake: "shake 0.3s ease-in-out",
      },
    },
  },
  plugins: [],
};

export default config;
