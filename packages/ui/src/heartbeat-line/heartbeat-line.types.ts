import type * as React from "react"

export type HeartbeatLineTone = "rose" | "emerald" | "brand" | "amber" | "sky"

export interface HeartbeatLineProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Accessible name for the trace. */
  label?: string
  /** Stroke tone. */
  tone?: HeartbeatLineTone
  /** Number of beats drawn across the width. Defaults to 3. */
  beats?: number
  /** Sweep animation on. Always static under reduced motion. Defaults to `true`. */
  animated?: boolean
}
