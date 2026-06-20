/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F7F5EF",
        ink: "#1B2A4A",
        forest: {
          DEFAULT: "#3F7D6B",
          dark: "#2E5E50",
          light: "#EAF2EF",
        },
        amber: {
          DEFAULT: "#F2B705",
          dark: "#C99304",
        },
        coral: {
          DEFAULT: "#E2725B",
          dark: "#C45A45",
        },
        line: "#DDD7C8",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-plex)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(27, 42, 74, 0.06), 0 4px 14px rgba(27, 42, 74, 0.06)",
      },
    },
  },
  plugins: [],
};
