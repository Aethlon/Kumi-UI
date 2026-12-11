import * as React from "react"

/* Token-driven theming (dark default) so components never branch on theme.
   There is exactly one brand hue (teal, --brand); it is not switchable. */

export type Theme = "dark" | "light"

export const THEMES: { value: Theme; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
]

const THEME_KEY = "kumi-theme"

interface ThemeContextValue {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined)

function getInitialTheme(defaultTheme?: Theme): Theme {
  if (typeof window === "undefined") return defaultTheme ?? "dark"
  try {
    const stored = window.localStorage.getItem(THEME_KEY)
    if (stored === "light" || stored === "dark") return stored
  } catch {
    // Storage unavailable (private mode): fall through to the defaults.
  }
  if (defaultTheme) return defaultTheme
  return "dark"
}

export function ThemeProvider({
  children,
  defaultTheme,
}: {
  children: React.ReactNode
  defaultTheme?: Theme
}) {
  // Initialize synchronously from storage so the first persistence effect
  // writes the stored value, never the default over it (StrictMode remount).
  const [theme, setThemeState] = React.useState<Theme>(() => getInitialTheme(defaultTheme))

  React.useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("light", theme === "light")
    root.dataset.theme = theme
    try {
      window.localStorage.setItem(THEME_KEY, theme)
    } catch {
      // Storage unavailable: the theme still applies for this session.
    }
  }, [theme])

  const value = React.useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme: setThemeState,
      toggleTheme: () => {
        setThemeState((t) => (t === "dark" ? "light" : "dark"))
        // Suppress per-element color transitions for two frames so the flip
        // is instant instead of animating hundreds of elements at once.
        if (typeof document === "undefined") return
        const root = document.documentElement
        root.dataset.themeSwitching = "true"
        const clear = () => {
          delete root.dataset.themeSwitching
        }
        if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
          window.requestAnimationFrame(() => window.requestAnimationFrame(clear))
        } else {
          clear()
        }
      },
    }),
    [theme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = React.useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider")
  return ctx
}
