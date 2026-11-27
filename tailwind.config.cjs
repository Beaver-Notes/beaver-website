const colors = require("tailwindcss/colors");
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

// Mirrors the Beaver app: neutral surfaces, amber as the only brand colour.
// App-only extras (mobile / tablet / folded screens) are left out on purpose.
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Same stack as the app's --selected-font.
        sans: [
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Inter",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        primary: colors.amber["400"],
        secondary: colors.amber["300"],
        neutral: { 750: "#333333" }, // the app's dark-mode border
        // Semantic aliases for page-level code. Values are the app's own
        // neutrals, set in src/assets/main.css and flipped by `.dark`.
        bg: token("bg"),
        surface: token("surface"),
        line: token("line"),
        ink: token("ink"),
        muted: token("muted"),
        faint: token("faint"),
        "brand-ink": token("brand-ink"),
      },
      borderColor: {
        DEFAULT: token("line"),
      },
      boxShadow: {
        app: "var(--shadow-sm)",
        "app-md": "var(--shadow-md)",
      },
      letterSpacing: {
        display: "-0.03em",
        heading: "-0.02em",
      },
      maxWidth: {
        wrap: "1200px",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
