import { createContext, useContext } from "react";

export type Theme = "light" | "dark";

export type ThemeContextValue = {
  /** The user's chosen theme. */
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

export const THEME_STORAGE_KEY = "lumina-theme";

export const ThemeContext = createContext<ThemeContextValue | null>(null);

/** Access the active theme. Must be used inside `<ThemeProvider>`. */
export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
}
