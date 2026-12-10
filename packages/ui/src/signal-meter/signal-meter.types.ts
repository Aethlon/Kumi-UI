import type * as React from "react"

export interface SignalMeterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role"> {
  /** Signal strength percent, clamped to 0–100. */
  value: number
  /** Accessible name. Default `"Signal"`. */
  label?: string
  /** Number of bars. Default `4`. */
  segments?: number
  /** Show the strength descriptor (Weak / Fair / Good / Excellent). Default `true`. */
  showStrength?: boolean
}
