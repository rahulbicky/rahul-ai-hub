"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type AcademicTheme = "light" | "dark";

interface AcademicThemeContextValue {
  theme: AcademicTheme;
  toggleTheme: () => void;
}

const AcademicThemeContext = createContext<AcademicThemeContextValue>({
  theme: "light",
  toggleTheme: () => {},
});

const STORAGE_KEY = "academic-profile-theme";

/**
 * Provides scoped light/dark mode for /profile/* routes without affecting
 * the main dark-themed portfolio (/). Defaults to clean academic white.
 */
export function AcademicThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<AcademicTheme>("light");

  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === "dark" || stored === "light") {
          setTheme(stored);
        }
      } catch {
        // Ignore storage errors
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  return (
    <AcademicThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        className="academic-shell min-h-screen flex flex-col"
        data-theme={theme}
      >
        {children}
      </div>
    </AcademicThemeContext.Provider>
  );
}

export function useAcademicTheme() {
  return useContext(AcademicThemeContext);
}
