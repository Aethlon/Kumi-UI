import type * as React from "react"

export interface ScoreMeterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role"> {
  /** Score between `min` and `max` (clamped). */
  value: number
  /** Range minimum. Default `0`. */
  min?: number
  /** Range maximum. Default `100`. */
  max?: number
  /** Accessible name. Default `"Score"`. */
  label?: string
  /** Number of segments. Default `10`. */
  segments?: number
  /** Show the grade pill (Excellent / Strong / Good / Fair / Needs work). Default `true`. */
  showGrade?: boolean
}
