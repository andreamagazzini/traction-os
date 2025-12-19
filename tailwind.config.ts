import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        copper: "#b87333",
        mint: "#1bbe90",
        ivory: "#fffff0",
        "british-green": "#143b22",
        "bistro-brown": "#3b2214",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      keyframes: {
        wave1: {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg) scale(1)' },
          '25%': { transform: 'translate(5%, 3%) rotate(2deg) scale(1.02)' },
          '50%': { transform: 'translate(2%, 5%) rotate(-1deg) scale(0.98)' },
          '75%': { transform: 'translate(-3%, 2%) rotate(1deg) scale(1.01)' },
        },
        wave2: {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg) scale(1)' },
          '25%': { transform: 'translate(-4%, 2%) rotate(-2deg) scale(0.98)' },
          '50%': { transform: 'translate(3%, -3%) rotate(1deg) scale(1.03)' },
          '75%': { transform: 'translate(2%, 4%) rotate(-1deg) scale(0.99)' },
        },
        wave3: {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
          '33%': { transform: 'translate(4%, -2%) rotate(2deg)' },
          '66%': { transform: 'translate(-2%, 3%) rotate(-2deg)' },
        },
      },
      animation: {
        wave1: 'wave1 20s ease-in-out infinite',
        wave2: 'wave2 25s ease-in-out infinite',
        wave3: 'wave3 18s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
