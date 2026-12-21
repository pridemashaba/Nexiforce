/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Grounds, sampled from the logo artwork
        navy: { DEFAULT: "#06152F", 800: "#0B2145", 700: "#14305F", 600: "#26457C" },
        // 600 carries white text at AA (5.6:1). 500 is for graphics and large marks only.
        brand: { DEFAULT: "#0B5ED7", 700: "#094CAE", 500: "#0878F9", 300: "#7CC0FF", 50: "#EAF3FE" },
        // Single accent, taken from the tip of the logo arrow
        cyan: { DEFAULT: "#19C8F5" },
        ink: { DEFAULT: "#0B1B33", soft: "#46566E" },
        line: "#D9E0EA",
        mist: "#F4F6F9",
        whatsapp: { DEFAULT: "#0B7A43", dark: "#086236" },
        danger: "#B42318",
      },
      fontFamily: {
        sans: ["Manrope", "Manrope Fallback", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: ["clamp(2.375rem, 1.55rem + 3.5vw, 4.125rem)", { lineHeight: "1.04", letterSpacing: "-0.035em", fontWeight: "700" }],
        h1: ["clamp(2.125rem, 1.6rem + 2.2vw, 3.25rem)", { lineHeight: "1.08", letterSpacing: "-0.03em", fontWeight: "700" }],
        h2: ["clamp(1.75rem, 1.4rem + 1.5vw, 2.5rem)", { lineHeight: "1.14", letterSpacing: "-0.025em", fontWeight: "700" }],
        h3: ["1.1875rem", { lineHeight: "1.35", letterSpacing: "-0.01em", fontWeight: "700" }],
        lead: ["clamp(1.0625rem, 1rem + 0.3vw, 1.1875rem)", { lineHeight: "1.65" }],
      },
      maxWidth: { page: "77.5rem", measure: "42rem" },
      spacing: { section: "clamp(4rem, 2.8rem + 4.6vw, 7rem)" },
      borderRadius: { control: "0.5rem", card: "0.75rem" },
      boxShadow: {
        card: "0 1px 2px rgb(11 27 51 / 0.05), 0 10px 28px -12px rgb(11 27 51 / 0.18)",
        float: "0 2px 6px rgb(11 27 51 / 0.12), 0 20px 48px -12px rgb(11 27 51 / 0.35)",
      },
      transitionDuration: { DEFAULT: "180ms" },
    },
  },
  plugins: [],
};
