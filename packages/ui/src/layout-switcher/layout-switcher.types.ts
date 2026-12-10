export type LayoutMode = "single" | "split" | "stacked"

export interface LayoutSwitcherProps {
  /** Controlled layout mode. */
  value?: LayoutMode
  /** Uncontrolled initial mode. Defaults to `"single"`. */
  defaultValue?: LayoutMode
  /** Fired when a different mode is chosen. Clicking the active mode is a no-op. */
  onValueChange?: (mode: LayoutMode) => void
  /** Accessible name for the group. Defaults to `"Layout"`. */
  label?: string
  /** Icon-only rendering; labels move to `sr-only` text. */
  iconOnly?: boolean
  disabled?: boolean
  id?: string
  className?: string
}
