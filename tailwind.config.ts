import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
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
        midnight: "#0B0D17",
        "neon-blue": "#00FFFF",
        "glitch-red": "#FF4F4F",
        "cyber-purple": "#A020F0",
        "uv-green": "#00FF7F",
        "magenta-glow": "#FF00FF",
        "soft-white": "#E0E0E0",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        orbitron: ["var(--font-orbitron)"],
        "space-grotesk": ["var(--font-space-grotesk)"],
      },
      backgroundImage: {
        "radial-dark": "radial-gradient(circle at center, #0b0d17 0%, #050709 100%)",
        "radial-blue": "radial-gradient(circle at center, rgba(0, 255, 255, 0.2) 0%, rgba(0, 255, 255, 0) 70%)",
        "radial-purple": "radial-gradient(circle at center, rgba(160, 32, 240, 0.2) 0%, rgba(160, 32, 240, 0) 70%)",
      },
      boxShadow: {
        "glow-blue": "0 0 15px rgba(0, 255, 255, 0.5)",
        "glow-red": "0 0 15px rgba(255, 79, 79, 0.5)",
        "glow-green": "0 0 15px rgba(0, 255, 127, 0.5)",
        "glow-purple": "0 0 15px rgba(160, 32, 240, 0.5)",
        "glow-magenta": "0 0 15px rgba(255, 0, 255, 0.5)",
      },
      textShadow: {
        "glow-blue": "0 0 10px rgba(0, 255, 255, 0.7)",
        "glow-red": "0 0 10px rgba(255, 79, 79, 0.7)",
        "glow-green": "0 0 10px rgba(0, 255, 127, 0.7)",
        "glow-purple": "0 0 10px rgba(160, 32, 240, 0.7)",
        "glow-magenta": "0 0 10px rgba(255, 0, 255, 0.7)",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    ({ addUtilities }) => {
      const newUtilities = {
        ".text-glow-blue": {
          textShadow: "0 0 10px rgba(0, 255, 255, 0.7)",
        },
        ".text-glow-red": {
          textShadow: "0 0 10px rgba(255, 79, 79, 0.7)",
        },
        ".text-glow-green": {
          textShadow: "0 0 10px rgba(0, 255, 127, 0.7)",
        },
        ".text-glow-purple": {
          textShadow: "0 0 10px rgba(160, 32, 240, 0.7)",
        },
        ".text-glow-magenta": {
          textShadow: "0 0 10px rgba(255, 0, 255, 0.7)",
        },
      }
      addUtilities(newUtilities)
    },
  ],
} satisfies Config

export default config
