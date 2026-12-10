import type * as React from "react"

export interface RadialGaugeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role"> {
  /** Raw value between `min` and `max` (clamped). */
  value: number
  /** Range minimum. Default `0`. */
  min?: number
  /** Range maximum. Default `100`. */
  max?: number
  /** Accessible name. Default `"Gauge"`. */
  label?: string
  /** Unit appended to the readout, e.g. `"%"` or `"°C"`. Default `"%"`. */
  unit?: string
  /** Number of major tick intervals around the arc. Default `10`. */
  ticks?: number
}
