/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design tokens
        bg: {
          0: "var(--bg-0)",
          1: "var(--bg-1)",
          2: "var(--bg-2)",
        },
        surface: {
          1: "var(--surface-1)",
          2: "var(--surface-2)",
          3: "var(--surface-3)",
        },
        gold: {
          DEFAULT: "var(--gold)",
          600: "var(--gold-600)",
          300: "var(--gold-300)",
        },
        blue: "var(--blue)",
        ink: {
          hi: "var(--text-hi)",
          mid: "var(--text-mid)",
          lo: "var(--text-lo)",
        },
        "deep-navy": "var(--bg-2)",

        // Back-compat keys so legacy markup keeps compiling
        primary: "var(--primary-color)",
        secondary: "var(--secondary-color)",
        backgroundDark: "var(--background-dark)",
        textLight: "var(--text-light)",
        textDark: "var(--text-dark)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-body)", "sans-serif"],
        poppins: ["var(--font-display)", "sans-serif"],
      },
      boxShadow: {
        "glow-gold": "0 0 40px -8px var(--gold-glow)",
        "glow-gold-sm": "0 0 20px -6px var(--gold-glow)",
        "glow-blue": "0 0 40px -8px var(--blue-glow)",
        card: "0 8px 30px rgba(0, 0, 0, 0.35)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(90deg, var(--gold-300), var(--gold))",
        "radial-glow":
          "radial-gradient(60% 60% at 50% 0%, rgba(255, 205, 41, 0.12), transparent 70%)",
        "navy-fade": "linear-gradient(180deg, var(--bg-2) 0%, transparent 100%)",
        "grid-faint":
          "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
      },
      borderRadius: {
        xl2: "1.25rem",
        xl3: "1.75rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "fade-in": "fade-in 0.6s ease-out both",
        shimmer: "shimmer 1.5s infinite",
        "spin-slow": "spin-slow 24s linear infinite",
      },
    },
  },
  plugins: [require("tailwind-scrollbar-hide")],
};
