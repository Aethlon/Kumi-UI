import type * as React from "react"

export type RunTraceTone = "mono" | "sky" | "emerald" | "amber" | "rose" | "violet" | "cyan" | "orange"

export interface RunTraceSpan {
  id?: string
  label: string
  /** Start offset as a percentage of the trace window (0–100). */
  start: number
  /** Duration as a percentage of the trace window. */
  duration: number
  depth?: number
  tone?: RunTraceTone
  /** Short dotmatrix meta shown at the row end, e.g. "320ms" or "$0.01". */
  meta?: string
}

export interface RunTraceProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  spans?: RunTraceSpan[]
  title?: string
  subtitle?: string
  onSelect?: (span: RunTraceSpan, index: number) => void
}
