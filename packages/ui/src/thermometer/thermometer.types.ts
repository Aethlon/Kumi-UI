import type * as React from "react"

export interface ThermometerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role"> {
  /** Temperature between `min` and `max` (clamped). */
  value: number
  /** Range minimum. Default `-10`. */
  min?: number
  /** Range maximum. Default `50`. */
  max?: number
  /** Accessible name. Default `"Temperature"`. */
  label?: string
  /** Unit appended to the readout. Default `"°C"`. */
  unit?: string
  /** Number of interval marks beside the tube. Default `5`. */
  ticks?: number
  /** Show the numeric readout. Default `true`. */
  showValue?: boolean
}
