import type { Config } from "tailwindcss";

const config: Config = {
  // ========== Content Configuration ==========
  // Specify which files to scan for Tailwind classes
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  // ========== Dark Mode Configuration ==========
  // Enable dark mode support
  // darkMode: "class", // Use 'class' strategy (add 'dark' class to html element)
  // darkMode: "media", // Use system preference (default)

  theme: {
    extend: {
      // ========== Colors ==========
      // Extend default color palette with custom colors
      // colors: {
      //   primary: "#3B82F6",
      //   secondary: "#8B5CF6",
      //   success: "#10B981",
      //   error: "#EF4444",
      //   warning: "#F59E0B",
      //   info: "#06B6D4",
      // },

      // ========== Spacing ==========
      // Add custom spacing values (margin, padding, gap, etc.)
      // spacing: {
      //   "128": "32rem",
      //   "144": "36rem",
      //   "160": "40rem",
      // },

      // ========== Font Family ==========
      // Define custom font families
      // fontFamily: {
      //   sans: ["Poppins", "ui-sans-serif", "system-ui"],
      //   serif: ["Merriweather", "Georgia"],
      //   mono: ["JetBrains Mono", "monospace"],
      // },

      // ========== Font Size ==========
      // Add custom font sizes for typography
      // fontSize: {
      //   "2xl": ["1.5rem", { lineHeight: "2rem" }],
      //   "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
      //   "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
      // },

      // ========== Border Radius ==========
      // Define custom border radius values
      // borderRadius: {
      //   sm: "0.25rem",
      //   base: "0.5rem",
      //   lg: "1rem",
      //   xl: "1.5rem",
      //   full: "9999px",
      // },

      // ========== Box Shadow ==========
      // Add custom shadow values for depth and elevation
      // boxShadow: {
      //   sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
      //   base: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
      //   lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
      //   xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
      //   inner: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)",
      // },

      // ========== Animation ==========
      // Create custom animations
      // animation: {
      //   fadeIn: "fadeIn 0.5s ease-in",
      //   slideUp: "slideUp 0.5s ease-out",
      //   bounce: "bounce 1s infinite",
      // },

      // ========== Keyframes ==========
      // Define animation keyframes
      // keyframes: {
      //   fadeIn: {
      //     "0%": { opacity: "0" },
      //     "100%": { opacity: "1" },
      //   },
      //   slideUp: {
      //     "0%": { transform: "translateY(20px)", opacity: "0" },
      //     "100%": { transform: "translateY(0)", opacity: "1" },
      //   },
      // },

      // ========== Transition Duration ==========
      // Add custom transition timing values
      // transitionDuration: {
      //   "0": "0ms",
      //   "150": "150ms",
      //   "300": "300ms",
      //   "500": "500ms",
      //   "700": "700ms",
      //   "1000": "1000ms",
      // },

      // ========== Width & Height ==========
      // Define custom size values
      // width: {
      //   "screen-sm": "640px",
      //   "screen-md": "768px",
      //   "screen-lg": "1024px",
      // },
      // height: {
      //   "screen": "100vh",
      //   "screen-sm": "90vh",
      //   "screen-md": "80vh",
      // },

      // ========== Z-Index ==========
      // Add custom stacking order values
      // zIndex: {
      //   "0": "0",
      //   "10": "10",
      //   "20": "20",
      //   "30": "30",
      //   "40": "40",
      //   "50": "50",
      //   "auto": "auto",
      // },

      // ========== Opacity ==========
      // Custom opacity values for transparency
      // opacity: {
      //   "0": "0",
      //   "5": "0.05",
      //   "10": "0.1",
      //   "20": "0.2",
      //   "50": "0.5",
      //   "75": "0.75",
      //   "90": "0.9",
      //   "100": "1",
      // },
    },
  },

  // ========== Plugins ==========
  // Extend Tailwind with third-party plugins
  plugins: [
    // require("@tailwindcss/forms"), // Form styling plugin
    // require("@tailwindcss/typography"), // Prose typography plugin
    // require("@tailwindcss/aspect-ratio"), // Aspect ratio utilities
    // require("@tailwindcss/container-queries"), // Container query support
  ],

  // ========== Safelist ==========
  // Force include classes that Tailwind can't detect statically
  // safelist: [
  //   "bg-red-500",
  //   "bg-green-500",
  //   "bg-blue-500",
  //   {
  //     pattern: /bg-(red|green|blue)-(100|200|300)/,
  //   },
  // ],

  // ========== CorePlugins ==========
  // Disable specific Tailwind utilities if needed
  // corePlugins: {
  //   preflight: true, // CSS reset (default: true)
  //   container: true, // Container utility (default: true)
  // },

  // ========== Important Flag ==========
  // Make all Tailwind utilities use !important (for specificity issues)
  // important: true,
};

export default config;
