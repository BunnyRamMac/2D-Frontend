/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js,svelte,ts}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Light theme
        light: {
          bg: {
            primary: "#ffffff",
            secondary: "#f9fafb",
            tertiary: "#f3f4f6",
          },
          text: {
            primary: "#111827",
            secondary: "#6b7280",
            tertiary: "#9ca3af",
          },
          border: "#e5e7eb",
          accent: "#3b82f6",
        },
        // Dark theme
        dark: {
          bg: {
            primary: "#0f172a",
            secondary: "#1e293b",
            tertiary: "#334155",
          },
          text: {
            primary: "#f1f5f9",
            secondary: "#cbd5e1",
            tertiary: "#94a3b8",
          },
          border: "#334155",
          accent: "#60a5fa",
        },
        // Focus theme
        focus: {
          bg: {
            primary: "#faf8f3",
            secondary: "#f5f2e9",
            tertiary: "#ebe7dc",
          },
          text: {
            primary: "#2d2a24",
            secondary: "#5c5854",
            tertiary: "#8a8681",
          },
          border: "#d4cfc4",
          accent: "#16a34a",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
        "slide-down": "slideDown 0.3s ease-out",
        "spin-slow": "spin 3s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
