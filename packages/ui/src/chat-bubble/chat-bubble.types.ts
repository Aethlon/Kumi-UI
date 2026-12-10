import type * as React from "react"

export interface ChatBubbleProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Bubble content. */
  children?: React.ReactNode
}
