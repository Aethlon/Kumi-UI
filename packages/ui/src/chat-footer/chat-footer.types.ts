import type * as React from "react"

export interface ChatFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Dotmatrix hint line rendered under the composer (e.g. keyboard shortcuts). */
  hint?: React.ReactNode
  /** Composer content, typically a `ChatInputBar`. */
  children?: React.ReactNode
}
