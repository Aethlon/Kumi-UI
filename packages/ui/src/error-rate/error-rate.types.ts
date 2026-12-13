import type * as React from "react"

export interface ErrorRateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Top-left metric name. Defaults to `"Error rate"`. */
  label?: string
  /** Headline percent for the window, e.g. `0.04` for 0.04%. */
  value: number
  /** Unit shown after the headline. Defaults to `"%"`. */
  unit?: string
  /** Top-right scope note, e.g. `"5xx"`. Defaults to `"5xx"`. */
  scopeLabel?: string
  /** Error percent per period, oldest first. Empty renders the card with no bars. */
  points: number[]
  /** Periods at or above this percent are breach spikes. Defaults to `1`. */
  threshold?: number
  /**
   * Periods above the threshold, shown in the caption
   * (`"Above 1% in 11 periods"`). When omitted, computed from `points`
   * as the count of periods `>= threshold`.
   */
  breaches?: number
  /** Window length in minutes, used for the axis and tooltip offsets. Defaults to `60`. */
  windowMinutes?: number
  /** Headline formatter. Defaults to two decimals trimmed (`0.04`, `1.5`, `0`). */
  formatValue?: (value: number) => string
}
