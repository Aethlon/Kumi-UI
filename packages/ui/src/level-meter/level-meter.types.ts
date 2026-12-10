import type * as React from "react"

export interface LevelMeterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role"> {
  /** Level percentage, clamped to 0–100. */
  value: number
  /** Accessible name. Default `"Level"`. */
  label?: string
  /** Number of ascending segments. Default `12`. */
  segments?: number
  /** Show the percentage readout. Default `true`. */
  showPercent?: boolean
}
