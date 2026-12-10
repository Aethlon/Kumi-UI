import type * as React from "react"

export interface ChartBrushProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Series values rendered as the mini overview. */
  data?: number[]
  /** Accessible name for the readouts and handles. */
  label?: string
  /**
   * Controlled brush window as inclusive `[start, end]` indices into `data`.
   * The brush always contains at least one point.
   */
  brush?: readonly [number, number]
  /** Initial brush window when uncontrolled. Defaults to the middle half. */
  defaultBrush?: readonly [number, number]
  /** Called whenever the brush window moves or resizes. */
  onBrushChange?: (brush: [number, number], values: number[]) => void
  /** Disables dragging, keyboard handles and the reset action. */
  disabled?: boolean
}
