import type { Theme } from "../theme"

/** The only themes that exist: "light" and "dark" (no system mode). */
export type ThemeMenuMode = Theme

export interface ThemeMenuProps {
  /** Controlled theme. Wins over the theme context when set. */
  value?: ThemeMenuMode
  /** Uncontrolled initial theme when no ThemeProvider is present. Defaults to "dark". */
  defaultValue?: ThemeMenuMode
  /** Fired with the chosen theme. */
  onValueChange?: (theme: ThemeMenuMode) => void
  /** Accessible name of the trigger. Defaults to "Open theme menu". */
  ariaLabel?: string
  align?: "start" | "center" | "end"
  disabled?: boolean
  id?: string
  className?: string
}
