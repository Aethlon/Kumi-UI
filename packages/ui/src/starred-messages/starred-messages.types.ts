import type * as React from "react"

export interface StarredMessageItem {
  id: string
  text: string
  author?: string
  /** Dotmatrix meta such as a timestamp ("08:42") or a short id ("#A013F"). */
  meta?: string
}

export interface StarredMessagesProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Messages the user has starred. */
  messages?: StarredMessageItem[]
  /** Heading shown above the rows. */
  label?: string
  /** Empty-state message when `messages` is empty. */
  emptyLabel?: string
  /** Fired when a row is clicked — jump to that message in the thread. */
  onJump?: (message: StarredMessageItem) => void
  /** When provided, each row gets an unstar button. */
  onUnstar?: (message: StarredMessageItem) => void
  children?: React.ReactNode
}
