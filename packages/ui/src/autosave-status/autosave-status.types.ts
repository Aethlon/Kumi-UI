import type * as React from "react"

export type AutosaveStatusState = "idle" | "dirty" | "saving" | "saved" | "error" | "offline"

export interface AutosaveStatusProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "onChange"> {
  state?: AutosaveStatusState
  /** Dotmatrix last-autosave timestamp. */
  savedAt?: string
  /** Cadence readout, e.g. `"every 30s"`. Shown when saved. */
  intervalLabel?: string
  onRetry?: () => void
}
