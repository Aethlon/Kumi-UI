import type * as React from "react"

export type DraftStatusState = "idle" | "saving" | "saved" | "error"

export interface DraftStatusProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "onChange"> {
  state?: DraftStatusState
  /** Dotmatrix timestamp shown when saved, e.g. `"12:03:441"` or `"09:41"`. */
  savedAt?: string
  /** Idle label override. */
  idleLabel?: string
  saveLabel?: string
  onSave?: () => void
  onRetry?: () => void
}
