import type * as React from "react"

export interface TypingBubbleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  sender?: string
  /** Dotmatrix timestamp. */
  time?: string
  avatarLabel?: string
  align?: "start" | "end"
  /** Visible status label. Defaults to "Typing". */
  label?: string
  /** Show the label text; when false it is sr-only. Defaults to true without a sender. */
  showLabel?: boolean
  children?: React.ReactNode
}
