import type * as React from "react"

export type SuggestionTone = "suggestion" | "opportunity" | "caution"

export type SuggestionState = "pending" | "applied" | "dismissed"

export interface SuggestionCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onResize"> {
  /** Suggestion headline. */
  title: React.ReactNode
  /** Supporting explanation under the headline. */
  description?: React.ReactNode
  /** Tone controlling the Badge: suggestion, opportunity, or caution. */
  tone?: SuggestionTone
  /** Model confidence, 0–100; shown as a Progress bar when present. */
  confidence?: number
  /** Dotmatrix meta line, e.g. source + timestamp. */
  meta?: React.ReactNode
  /** Apply button label. */
  applyLabel?: React.ReactNode
  /** Dismiss button label. */
  dismissLabel?: React.ReactNode
  /** Disables Apply / Dismiss. */
  disabled?: boolean
  /** Fired when Apply is clicked. */
  onApply?: () => void
  /** Fired when Dismiss is clicked. */
  onDismiss?: () => void
  /** Fired when Undo returns the card to pending. */
  onUndo?: () => void
}
