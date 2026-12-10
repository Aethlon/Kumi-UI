import type * as React from "react"

export type EcgLineTone = "rose" | "emerald" | "brand" | "amber" | "sky"

export interface EcgLineProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Accessible name for the trace. */
  label?: string
  /** Stroke tone. */
  tone?: EcgLineTone
  /** Sweep animation on. Always static under reduced motion. Defaults to `true`. */
  animated?: boolean
  /** Faint measurement grid behind the trace. Defaults to `true`. */
  showGrid?: boolean
}
