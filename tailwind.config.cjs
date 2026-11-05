const colors = require("tailwindcss/colors");

module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Geist", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["Geist Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        primary: colors.amber["400"],
        secondary: colors.amber["300"],
        sticker: {
          yellow: "#ffefa3",
          coral: "#ffb3ab",
          green: "#d9f0b3",
          blue: "#dde8ff",
          ink: "#111111",
        },
      },
      borderRadius: {
        sticker: "28px",
      },
      boxShadow: {
        sticker:
          "0 1px 2px rgb(0 0 0 / 0.06), 0 12px 32px -12px rgb(0 0 0 / 0.18)",
      },
      animation: {
        shine: "shine 1s",
      },
      keyframes: {
        shine: {
          "100%": { left: "125%" },
        },
      },
      letterSpacing: {
        display: "-0.02em",
        heading: "-0.01em",
      },
    },
  },
  plugins: [],
};
