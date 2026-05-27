import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette extracted from the legacy Tobira HTML, renamed for AgentLink.
        agentlink: {
          bg: "#FDFBF7",
          surface: "#FFFDFB",
          dark: "#1A1612",
          muted: "#8A867D",
          accent: "#CB542D",
          accentHover: "#D14A18",
          border: "#EAE1D9",
          yellow: "#FFEC99",
          orange: "#FFD880",
          tag: "#FFD266"
        },
        // Common neutrals used throughout the legacy markup, exposed as named tokens
        // so we don't sprinkle hex literals across the codebase.
        ink: {
          50: "#FAFAF8",
          100: "#F7F5F2",
          200: "#F2EEE8",
          300: "#E8E4DE",
          400: "#C4C0BB",
          500: "#A8A29E",
          600: "#78716C",
          700: "#44403C",
          800: "#1A1612"
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Outfit", "Inter", "sans-serif"],
        serif: ["'Playfair Display'", "serif"],
        mono: ["'Space Mono'", "ui-monospace", "monospace"]
      }
    }
  },
  plugins: []
};

export default config;
