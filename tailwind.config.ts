import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    // Paliers de la maquette (le palier 900 est le passage bureau).
    screens: {
      sm: "640px",
      desk: "900px",
      lg: "1024px",
      wide: "1140px",
      xl: "1200px",
    },
    extend: {
      colors: {
        // ---- Charte de la refonte (valeurs : design-mockups/refonte-vitrine-pro/PLAN.md). Variables définies dans globals.css, clair et sombre.
        paper: "var(--bg)",
        surface: "var(--surface)",
        soft: "var(--soft)",
        tint: "var(--tint)",
        line: "var(--div)",
        rule: "var(--bd)",
        field: "var(--field)",
        ink: { DEFAULT: "var(--t1)", soft: "var(--t2)", mute: "var(--t3)" },
        action: { DEFAULT: "var(--act)", press: "var(--act-p)", pressed: "#135A19", text: "var(--act-t)" },
        mark: "var(--brand)",
        "rule-green": "var(--acc-rule)",
        night: "var(--ink)",
        alert: { DEFAULT: "var(--err)", bg: "var(--err-bg)" },
        "on-night": {
          DEFAULT: "var(--ink-t1)",
          soft: "var(--ink-t2)",
          action: "var(--ink-act)",
          rule: "var(--ink-rule)",
        },
        bezel: "var(--bezel)",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        display: ["var(--font-montserrat)", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      borderRadius: {
        // Coins par rôle (charte) : boutons 12, bouton réduit 10, téléphone 46, écran 38, photo 4, registre 0.
        btn: '12px',
        'btn-sm': '10px',
        phone: '46px',
        screen: '38px',
        photo: '4px',
      },
      boxShadow: {
        // Ombres par rôle (charte) : seul le téléphone a de la profondeur ; le reste est plat, séparé par des filets.
        device: 'var(--dev-sh), inset 0 0 0 1px rgba(255,255,255,.07)',
        'device-night': 'var(--dev-sh-ink), inset 0 0 0 1px rgba(255,255,255,.07)',
        btn: 'inset 0 1px 0 rgba(255,255,255,.14), 0 1px 2px rgba(21,33,26,.22)',
        'btn-outline': 'inset 0 0 0 1.5px var(--t1)',
        'btn-night': 'inset 0 0 0 1.5px rgba(230,236,231,.55)',
        'btn-night-hover': 'inset 0 0 0 1.5px var(--ink-t1)',
        'ring-line': '0 0 0 1px var(--div)',
        'ring-rule': 'inset 0 0 0 1px var(--bd)',
        'bar-rule': 'inset 3px 0 var(--bd)',
        'bar-green': 'inset 3px 0 var(--acc-rule)',
      },
    },
  },
  plugins: [],
};
export default config;
