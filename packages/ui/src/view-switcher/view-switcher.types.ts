export type ViewMode = "list" | "grid"

export interface ViewSwitcherProps {
  /** Controlled view mode. */
  value?: ViewMode
  /** Uncontrolled initial mode. Defaults to `"list"`. */
  defaultValue?: ViewMode
  /** Fired when a different mode is chosen. Clicking the active mode is a no-op. */
  onValueChange?: (mode: ViewMode) => void
  /** Accessible name for the group. Defaults to `"View"`. */
  label?: string
  /** Icon-only rendering; labels move to `sr-only` text. */
  iconOnly?: boolean
  disabled?: boolean
  id?: string
  className?: string
}
