import type * as React from "react"

export interface SuggestedReply {
  /** Stable suggestion id. */
  id: string
  /** Suggested reply text. */
  text: string
  /** Optional confidence from 0 to 1, rendered as a dotmatrix percentage. */
  confidence?: number
}

export interface SuggestedRepliesProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** AI-drafted suggestions to offer. Dismissed items hide immediately. */
  suggestions: SuggestedReply[]
  /** Called with the chosen suggestion when the user applies it. */
  onApply?: (suggestion: SuggestedReply) => void
  /** Called with the suggestion id when the user dismisses it. */
  onDismiss?: (id: string) => void
  /** Header label. Defaults to `Suggested replies`. */
  label?: string
  /** Disable apply and dismiss actions. */
  disabled?: boolean
}
