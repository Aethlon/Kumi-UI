import * as React from "react"

/* Token-driven theming (dark default) so components never branch on theme.
   One accent at a time keeps the rest of the UI monochrome. */

export type Theme = "dark" | "light"
export type Accent = "teal" | "azure" | "violet" | "rose" | "amber"

export const THEMES: { value: Theme; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
]

export const ACCENTS: Accent[] = ["teal", "azure", "violet", "rose", "amber"]

const THEME_KEY = "kumi-theme"
const ACCENT_KEY = "kumi-accent"

interface ThemeContextValue {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  accent: Accent
  setAccent: (accent: Accent) => void
}

const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined)

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark"
  const stored = window.localStorage.getItem(THEME_KEY)
  if (stored === "light" || stored === "dark") return stored
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"
}

function getInitialAccent(): Accent {
  if (typeof window === "undefined") return "teal"
  const stored = window.localStorage.getItem(ACCENT_KEY)
  return ACCENTS.includes(stored as Accent) ? (stored as Accent) : "teal"
}

export function ThemeProvider({
  children,
  defaultTheme = "dark",
  defaultAccent = "teal",
}: {
  children: React.ReactNode
  defaultTheme?: Theme
  defaultAccent?: Accent
}) {
  const [theme, setThemeState] = React.useState<Theme>(() => defaultTheme)
  const [accent, setAccentState] = React.useState<Accent>(() => defaultAccent)

  React.useEffect(() => {
    setThemeState(getInitialTheme())
    setAccentState(getInitialAccent())
  }, [])

  React.useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("light", theme === "light")
    root.dataset.theme = theme
    window.localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  React.useEffect(() => {
    const root = document.documentElement
    if (accent === "teal") {
      delete root.dataset.accent
    } else {
      root.dataset.accent = accent
    }
    window.localStorage.setItem(ACCENT_KEY, accent)
  }, [accent])

  const value = React.useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme: setThemeState,
      toggleTheme: () => setThemeState((t) => (t === "dark" ? "light" : "dark")),
      accent,
      setAccent: setAccentState,
    }),
    [theme, accent],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = React.useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider")
  return ctx
}
