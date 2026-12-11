import type * as React from "react"

export interface TypingBubbleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  sender?: string
  /** Dotmatrix timestamp. */
  time?: string
  avatarLabel?: string
  align?: "start" | "end"
  /** Status label, exposed as the status region's accessible name
      (dots stay aria-hidden). Defaults to "Typing". */
  label?: string
  /** Show the label text; when false it is sr-only. Defaults to true without a sender. */
  showLabel?: boolean
  /** Freeze the dot wave in its static state (e.g. demo hover/handover).
      Reduced motion freezes it the same way. */
  paused?: boolean
  children?: React.ReactNode
}
