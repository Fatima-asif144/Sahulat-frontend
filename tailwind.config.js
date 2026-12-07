// Design tokens (names kept so every page keeps working):
// royal = berry plum (primary), coral = golden amber (accent), lavender = soft blush tint, paper = warm cream.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {
    colors: {
      royal: { DEFAULT: "#7A1F4B", dark: "#4E112F", soft: "#A63D6F" },
      lavender: { DEFAULT: "#F8EEF2", deep: "#EBD3DD" },
      coral: { DEFAULT: "#F0B03A", dark: "#9A5B06" },
      ink: "#2A1220", paper: "#FCF8F3",
    },
    fontFamily: { sans: ["DM Sans", "Noto Naskh Arabic", "sans-serif"], display: ["Sora", "Noto Naskh Arabic", "sans-serif"] },
    boxShadow: { glow: "0 12px 28px -10px rgba(122,31,75,.5)", soft: "0 8px 28px -14px rgba(78,17,47,.28)" },
  } },
  plugins: [],
};
