import type * as React from "react"

export interface ThinkingBubbleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  sender?: string
  /** Dotmatrix timestamp. */
  time?: string
  avatarLabel?: string
  align?: "start" | "end"
  /** Visible status label. Defaults to "Thinking". */
  label?: string
  /** Show the label text; when false it is sr-only. Defaults to true without a sender. */
  showLabel?: boolean
  /** Dotmatrix elapsed label, e.g. "00:03". */
  elapsedLabel?: string
  /** Additive: freeze the dot wave and brain breathe (e.g. demo hover/handover). */
  paused?: boolean
  children?: React.ReactNode
}
