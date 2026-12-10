import type * as React from "react"

export type InsightConfidence = "low" | "medium" | "high"

export interface InsightCardProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Insight headline. */
  title: string
  /** Supporting explanation rendered under the title. */
  description?: React.ReactNode
  /** Model confidence, 0-100. Clamped before display. */
  confidence?: number
  /** Confidence band. Derived from `confidence` when omitted. */
  confidenceLevel?: InsightConfidence
  /** Dotmatrix timestamp, e.g. "08:42". */
  time?: string
  /** Dotmatrix provenance label, e.g. "RUN #A013F". */
  source?: string
  acknowledged?: boolean
  acknowledgeLabel?: string
  onAcknowledge?: () => void
  children?: React.ReactNode
}
