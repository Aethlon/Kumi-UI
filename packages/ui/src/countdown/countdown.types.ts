import type * as React from "react"

export interface CountdownProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Moment the countdown reaches zero: a `Date`, epoch ms, or ISO string. */
  target: Date | number | string
  /** Heading above the cells. Default `"Countdown"`. */
  label?: string
  /** Freeze the remaining time. The interval is cleared while paused. */
  paused?: boolean
  /** Tick cadence in ms. Default `1000`. */
  intervalMs?: number
  /** Fired once when the remaining time reaches zero. */
  onComplete?: () => void
  /** Caption swapped in at zero. Default `"Complete"`. */
  completeLabel?: string
}
