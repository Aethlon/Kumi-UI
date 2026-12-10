export interface SidebarToggleProps {
  /** Controlled expanded state of the sidebar. */
  expanded?: boolean
  /** Uncontrolled initial state. Defaults to `true`. */
  defaultExpanded?: boolean
  /** Fired with the next expanded state. */
  onExpandedChange?: (expanded: boolean) => void
  /** Accessible name. Defaults to `"Toggle sidebar"`. */
  label?: string
  /** Id of the sidebar element this button controls (`aria-controls`). */
  controlsId?: string
  /** Show the text label beside the icon. Defaults to `false` (icon-only). */
  showLabel?: boolean
  disabled?: boolean
  id?: string
  className?: string
}
