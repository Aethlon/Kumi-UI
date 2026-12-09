export type LayoutPattern = "hero-left" | "hero-center" | "split" | "grid"

export interface LayoutCardProps {
  /** Layout preset name, shown as the card title. */
  name: string
  /** Optional supporting line under the name. */
  description?: string
  /** Wireframe structure to preview. Defaults to `"hero-left"`. */
  pattern?: LayoutPattern
  /**
   * Breakpoint meta shown in the dotmatrix badge, e.g. `"TABLET · ≥768"`.
   * Defaults to the pattern breakpoint; pass `""` to hide the badge.
   */
  breakpoint?: string
  /** Controlled selected state. Pair with `onSelect`. */
  selected?: boolean
  /** Initial selected state when uncontrolled. Defaults to `false`. */
  defaultSelected?: boolean
  /** Fires with the active pattern when the select button is activated. */
  onSelect?: (pattern: LayoutPattern) => void
  /** Disables the select button and dims the card. */
  disabled?: boolean
  /** Additional classes merged onto the root element. */
  className?: string
}
