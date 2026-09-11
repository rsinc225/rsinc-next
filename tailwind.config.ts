import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1E8F2A",
          dark: "#15731F",
          light: "#4ADE80",
          softer: "#DCFCE7",
        },
        secondary: {
          DEFAULT: "#4F46E5",
          dark: "#4338CA",
          softer: "#EEF2FF",
        },
        success: "#16A34A",
        warning: "#D97706",
        error: "#DC2626",
        info: "#2563EB",
        brand: {
          facebook: "#1877F2",
          linkedin: "#0A66C2",
          whatsapp: "#25D366",
        },
        light: {
          background: "#FFFFFF",
          surface: "#FAFAFA",
          surfaceElevated: "#F8FAFC",
          text: "#0F172A",
          textSecondary: "#475569",
          border: "#E2E8F0",
        },
        dark: {
          background: "#020617", // Slate 950 - Profond et Riche
          surface: "#0F172A",    // Slate 900 - Cartes
          surfaceElevated: "#1E293B", // Slate 800 - Elements flottants
          text: "#F8FAFC",       // Slate 50 - Blanc cassé lisible
          textSecondary: "#94A3B8", // Slate 400 - Gris doux
          border: "#1E293B",     // Slate 800 - Bordures subtiles
        },
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "sans-serif"],
      },
      fontSize: {
        display: ["clamp(2.5rem, 1.5rem + 5vw, 4.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        h2: ["clamp(2rem, 1.5rem + 2vw, 3rem)", { lineHeight: "1.2", letterSpacing: "-0.015em", fontWeight: "700" }],
        h3: ["clamp(1.25rem, 1rem + 0.8vw, 1.5rem)", { lineHeight: "1.3", fontWeight: "700" }],
        body: ["1rem", { lineHeight: "1.6" }],
        caption: ["0.875rem", { lineHeight: "1.4" }],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      boxShadow: {
        'soft': '0 8px 20px rgba(44, 184, 52, 0.08), 0 4px 10px rgba(0, 0, 0, 0.03)',
        'soft-hover': '0 15px 30px rgba(44, 184, 52, 0.15), 0 8px 15px rgba(0, 0, 0, 0.05)',
        'primary-xs': '0 1px 2px rgba(30, 143, 42, 0.12)',
        'primary-sm': '0 2px 4px rgba(30, 143, 42, 0.15)',
        'primary-md': '0 4px 12px rgba(30, 143, 42, 0.20)',
        'primary-lg': '0 8px 24px rgba(30, 143, 42, 0.25)',
      },
      transitionDuration: {
        0: '0ms',
        100: '100ms',
        200: '200ms',
        300: '300ms',
        500: '500ms',
      },
      transitionTimingFunction: {
        'out-soft': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-soft': 'cubic-bezier(0.7, 0, 0.84, 0)',
        'in-out-soft': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-slower': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'marquee': 'marquee 25s linear infinite',
        'bounce-slow': 'bounce-slow 2.5s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
