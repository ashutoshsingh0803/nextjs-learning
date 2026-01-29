// EXAMPLE 6: useContext - Shared State
// Location: src/app/examples/theme-context.tsx

"use client";

import { createContext, useContext, useState } from "react";

// Create context
const ThemeContext = createContext<{
  theme: string;
  toggleTheme: () => void;
} | null>(null);

// Provider component
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook
function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}

// Component using context
export function ThemeExample() {
  const { theme, toggleTheme } = useTheme();

  const bgColor = theme === "light" ? "#ffffff" : "#1a1a1a";
  const textColor = theme === "light" ? "#000000" : "#ffffff";

  return (
    <div
      style={{
        backgroundColor: bgColor,
        color: textColor,
        padding: "1rem",
        borderRadius: "4px",
        marginTop: "1rem",
      }}
    >
      <h3>Current Theme: {theme.toUpperCase()}</h3>
      <button
        onClick={toggleTheme}
        style={{
          padding: "0.5rem 1rem",
          backgroundColor: theme === "light" ? "#333" : "#eee",
          color: theme === "light" ? "#fff" : "#000",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Toggle Theme
      </button>
    </div>
  );
}

// Wrapper component
export function ContextExample() {
  return (
    <div style={{ border: "1px solid #4ecdc4", padding: "1rem", margin: "1rem 0" }}>
      <h2>useContext - Shared State</h2>
      <p style={{ fontSize: "0.9em", color: "#666" }}>
        useContext shares state across components without prop drilling
      </p>
      <ThemeProvider>
        <ThemeExample />
        <ThemeExample />
      </ThemeProvider>
    </div>
  );
}
