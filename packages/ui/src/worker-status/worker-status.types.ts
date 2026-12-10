import type * as React from "react"

export interface WorkerStatusProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Visible label. Falls back to the canonical label for `status`. */
  label?: string
  /** Custom label content; wins over `label` when both are given. */
  children?: React.ReactNode
}
