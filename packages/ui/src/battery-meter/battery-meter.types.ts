import type * as React from "react"

export interface BatteryMeterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role"> {
  /** Charge percentage, clamped to 0–100. */
  value: number
  /** Accessible name. Default `"Battery"`. */
  label?: string
  /** Number of segments in the cell outline. Default `5`. */
  segments?: number
  /** Show a lightning glyph and “Charging” caption. */
  charging?: boolean
  /** Show the percentage readout. Default `true`. */
  showPercent?: boolean
}
