export interface CollapseToggleProps {
  /** Controlled expanded state of the section. */
  expanded?: boolean
  /** Uncontrolled initial state. Defaults to `false`. */
  defaultExpanded?: boolean
  /** Fired with the next expanded state. */
  onExpandedChange?: (expanded: boolean) => void
  /** Visible label naming the section being collapsed/expanded. */
  label?: string
  /** Id of the controlled region (`aria-controls`). */
  controlsId?: string
  disabled?: boolean
  id?: string
  className?: string
}
