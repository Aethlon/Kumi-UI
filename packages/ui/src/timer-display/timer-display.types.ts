import type * as React from "react"

export interface TimerDisplayProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Heading above the readout. Default `"Timer"`. */
  label?: string
  /** Elapsed time (ms) the stopwatch starts from. Default `0`. */
  initialMs?: number
  /** Start counting on mount. Default `false`. */
  autoStart?: boolean
  /** Cap elapsed time; reaching the cap stops the watch. */
  maxMs?: number
  /** Show centiseconds (`.00`). Default `true`. */
  showCentiseconds?: boolean
  /** Tick cadence in ms. Default `100`. */
  intervalMs?: number
  /** Fired on every tick with the current elapsed ms. */
  onTick?: (elapsedMs: number) => void
  /** Fired once when a `maxMs` cap is reached. */
  onComplete?: () => void
  /** Fired from the reset button. */
  onReset?: () => void
}
