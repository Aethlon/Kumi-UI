import type { Theme } from "../theme"

/** The only themes that exist: `"light"` and `"dark"` (no system mode). */
export type ThemeMode = Theme

export interface ThemeSwitcherProps {
  /** Controlled theme. Wins over the theme context when set. */
  value?: ThemeMode
  /** Uncontrolled initial theme when no ThemeProvider is present. Defaults to `"dark"`. */
  defaultValue?: ThemeMode
  /** Fired with the chosen theme. */
  onValueChange?: (theme: ThemeMode) => void
  /** Accessible name of the trigger. Defaults to `"Switch theme"`. */
  label?: string
  disabled?: boolean
  id?: string
  className?: string
}
