"use client";

import posthog from "posthog-js";
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type ThemeContextType = {
  theme: string;
  setTheme: Dispatch<SetStateAction<string>>;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const THEME_VARIANTS: Record<string, string[]> = {
  default: ["default"],
  catppuccin: ["latte", "frappe", "macchiato", "mocha"],
  everforest: ["light", "dark"],
  nord: ["snow storm", "polar night"],
  gruvbox: ["light", "dark"],
  sonokai: ["default", "atlantis", "andromeda", "shusia", "maia", "espresso"],
  dracula: ["alucard", "dracula"],
};

interface ThemeProviderProps {
  children: ReactNode;
}

/**
 * Defines and returns the ThemeContext provider.
 * @param children Any `ReactNode` children.
 * @returns The ThemeContext provider.
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<string>("default-default");
  const [isThemeRestored, setIsThemeRestored] = useState(false);
  const userInitiatedRef = useRef<boolean>(false);

  // When using setTheme throughout the app, actually use this instead
  // to let the context know it's a user-defined action
  const setThemeUser: Dispatch<SetStateAction<string>> = useCallback(
    (value) => {
      userInitiatedRef.current = true;
      setTheme(value);
    },
    [setTheme],
  );

  // Restore saved state once on mount (client-only)
  useEffect(() => {
    const id = window.setTimeout(() => {
      const storedTheme = sessionStorage.getItem("theme");
      if (storedTheme) {
        setTheme(storedTheme);
      }
      setIsThemeRestored(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  // Update session storage when theme changes
  useEffect(() => {
    if (!isThemeRestored) {
      return;
    }
    sessionStorage.setItem("theme", theme);
  }, [isThemeRestored, theme]);

  // Add/ update data attr on root for theme
  useEffect(() => {
    if (!isThemeRestored) {
      return;
    }

    const root = document.documentElement;
    root.setAttribute("data-theme", theme);

    // Only capture if change was explicitly user-initiated
    if (!userInitiatedRef.current) {
      return;
    }

    posthog.capture("theme-changed", { newTheme: theme });

    // Reset flag after capturing
    userInitiatedRef.current = false;
  }, [isThemeRestored, theme]);

  // Only recompute when deps change
  const value = useMemo(() => ({ theme, setTheme: setThemeUser }), [theme, setThemeUser]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/**
 * Activates the theme context.
 * @returns The theme context.
 */
export function useTheme(): ThemeContextType {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
