export interface ExpandAllProps {
  /** Fired when the button is activated; expand everything in the target tree/list. */
  onExpand?: () => void
  /** Visible label. Defaults to `"Expand all"`. */
  label?: string
  /** Number of groups currently expanded, shown as a dotmatrix readout. */
  expandedCount?: number
  /** Total number of groups, shown after a slash when both counts are given. */
  totalCount?: number
  disabled?: boolean
  id?: string
  className?: string
}
