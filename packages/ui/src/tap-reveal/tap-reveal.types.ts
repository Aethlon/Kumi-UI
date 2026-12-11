import type * as React from "react"

export interface TapRevealProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Base layer, visible outside the reveal circle. */
  children?: React.ReactNode
  /** Revealed layer shown through the circular mask under the pointer. */
  reveal?: React.ReactNode
  /** Reveal circle radius in pixels. @default 88 */
  radius?: number
  /**
   * "hold" reveals only while pressed; "toggle" keeps the reveal after a tap.
   * @default "hold"
   */
  mode?: "hold" | "toggle"
  /** Accessible label for the focusable root. */
  label?: string
  /** Controlled revealed state. Omit for the internal state. */
  revealed?: boolean
  /** Initial revealed state when uncontrolled. @default false */
  defaultRevealed?: boolean
  /** Called whenever a pointer or keyboard request changes the reveal. */
  onRevealedChange?: (revealed: boolean) => void
}
