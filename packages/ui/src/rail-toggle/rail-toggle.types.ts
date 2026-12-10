export interface RailToggleProps {
  /** Controlled expanded state of the navigation rail. */
  expanded?: boolean
  /** Uncontrolled initial state. Defaults to `false` (icon rail collapsed). */
  defaultExpanded?: boolean
  /** Fired with the next expanded state. */
  onExpandedChange?: (expanded: boolean) => void
  /** Accessible name. Defaults to `"Toggle rail"`. */
  label?: string
  /** Id of the rail element this button controls (`aria-controls`). */
  controlsId?: string
  /** Show the text label beside the icon. Defaults to `false` (icon-only). */
  showLabel?: boolean
  disabled?: boolean
  id?: string
  className?: string
}
