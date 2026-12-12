import type * as React from "react"

export type BatchProgressStatus = "idle" | "running" | "done" | "failed"

export interface BatchProgressItem {
  /** Stable row identity. */
  id: string
  /** Row title, e.g. a batch or run name. */
  label: string
  /** Completed units. Clamped to `total` for display. */
  current: number
  /** Total units in the batch. */
  total: number
  /** Row state; drives the fill tone and trailing note. Defaults to `"idle"`. */
  status?: BatchProgressStatus
  /** Trailing muted text for running/idle rows, e.g. the engines being asked. */
  meta?: string
  /** Trailing text for done rows, e.g. elapsed time. Defaults to `"Done"`. */
  elapsed?: string
}

export interface BatchProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Batch rows to render. Empty renders nothing. */
  items: BatchProgressItem[]
  /** Dot columns per bar (two rows of dots). Defaults to 96. */
  cells?: number
}
