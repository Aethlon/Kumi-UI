import type * as React from "react"

export type ReadingIndicatorStatus = "sent" | "delivered" | "seen" | "typing"

export interface ReadingIndicatorProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Delivery state shown to the reader. Defaults to `seen`. */
  status?: ReadingIndicatorStatus
  /** Visible label. Defaults to a status noun such as "Seen". */
  label?: string
  /** Hide the visible label while keeping it available to screen readers. */
  showLabel?: boolean
  /** Optional dotmatrix timestamp rendered after the label, e.g. "08:42". */
  timestamp?: string
  /** Custom label content; overrides `label` when provided. */
  children?: React.ReactNode
}
