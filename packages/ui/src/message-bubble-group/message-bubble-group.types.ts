import type * as React from "react"

export interface MessageBubbleGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Optional group label shown above the bubbles. */
  label?: string
  /** Optional dotmatrix timestamp beside the label. */
  time?: string
  /** Bubble nodes (typically `ChatBubble` or `Bubble`). */
  children?: React.ReactNode
}
