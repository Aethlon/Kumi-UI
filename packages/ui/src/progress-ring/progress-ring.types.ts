import type * as React from "react"

export interface ProgressRingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role"> {
  /** Raw value between `min` and `max` (clamped). */
  value: number
  /** Range minimum. Default `0`. */
  min?: number
  /** Range maximum. Default `100`. */
  max?: number
  /** Accessible name, also shown under the ring. Default `"Progress"`. */
  label?: string
  /** Ring stroke width in viewBox units. Default `8`. */
  strokeWidth?: number
  /** Show the percentage readout in the centre. Default `true`. */
  showValue?: boolean
}
