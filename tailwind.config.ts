import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // warm plum-wine void — a dark that feels lit from within, never cold
        void: {
          950: "#0d0710",
          900: "#150a14",
          800: "#1f0f1c",
          700: "#2c1628",
          600: "#3b2037",
          500: "#4d2c47",
        },
        // the heart / love / bonding — luminous rose-coral
        love: {
          500: "#ff5d7d",
          400: "#ff85a0",
          300: "#ffb1c2",
        },
        // compassion / kindness / the lamp — warm amber-gold
        warmth: {
          500: "#f6b352",
          400: "#fac97c",
          300: "#ffe1ab",
        },
        // trust / cooperation / growth — living jade
        trust: {
          500: "#3fceac",
          400: "#6fdcc3",
          300: "#a3ebda",
        },
        // resonance / connection / shared consciousness — luminous violet
        bond: {
          500: "#a98bf5",
          400: "#c0aaf8",
          300: "#d8cbfb",
        },
        // fragmentation / fear / hatred — the cold that warmth withdraws from
        rift: {
          500: "#6b7a9a",
          400: "#8a97b2",
          300: "#aab4c9",
        },
        // warm bone / petal-white text
        bone: {
          50: "#fdf4f1",
          100: "#f8eae5",
          300: "#dcc6c6",
          500: "#a98a92",
        },
      },
      fontFamily: {
        display: ['"Fraunces"', "ui-serif", "Georgia", "serif"],
        serif: ['"Spectral"', "ui-serif", "Georgia", "serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
        zh: ['"Noto Serif SC"', "serif"],
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(255,93,125,0.42), 0 0 120px -40px rgba(246,179,82,0.30)",
        loveglow: "0 0 40px -8px rgba(255,93,125,0.5)",
        bondglow: "0 0 40px -8px rgba(169,139,245,0.45)",
        trustglow: "0 0 40px -8px rgba(63,206,172,0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
