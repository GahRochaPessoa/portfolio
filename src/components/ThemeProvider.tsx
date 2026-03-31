"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getPreferredTheme(): Theme {
  if (typeof window === "undefined") return "light";

  const stored = window.localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") {
    return stored;
  }

  const prefersDark = window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  return prefersDark ? "dark" : "light";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Start with light on both server and client to avoid hydration mismatch.
  const [theme, setTheme] = useState<Theme>("light");

  // After mount, read the real preference (localStorage / prefers-color-scheme).
  useEffect(() => {
    const preferred = getPreferredTheme();
    if (preferred !== "light") {
      // This runs only once after mount; lint rule is conservative here.
      // We keep it to respect user/system preference while starting from a stable SSR value.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTheme(preferred);
    }
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const body = document.body;
    body.setAttribute("data-theme", theme);
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}

