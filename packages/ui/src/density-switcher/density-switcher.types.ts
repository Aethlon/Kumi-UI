export type Density = "comfortable" | "cozy" | "compact"

export interface DensitySwitcherProps {
  /** Controlled density. */
  value?: Density
  /** Uncontrolled initial density. Defaults to `"comfortable"`. */
  defaultValue?: Density
  /** Fired when a different density is chosen. Clicking the active one is a no-op. */
  onValueChange?: (density: Density) => void
  /** Accessible name for the group. Defaults to `"Density"`. */
  label?: string
  disabled?: boolean
  id?: string
  className?: string
}
