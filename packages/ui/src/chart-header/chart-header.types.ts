import type * as React from "react"

export type ChartInsightTone = "up" | "down" | "flat"

export interface ChartHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string
  /** One-line takeaway under the title, e.g. "Runs up 12% week over week". */
  insight?: string
  insightTone?: ChartInsightTone
  /** Dotmatrix telemetry, e.g. "UPDATED 08:42". */
  meta?: string
  /** Short badge label next to the title, e.g. "LIVE". */
  badgeLabel?: string
  /** Header actions, usually small Buttons. */
  actions?: React.ReactNode
  children?: React.ReactNode
}
