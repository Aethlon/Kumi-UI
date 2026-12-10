import type * as React from "react"

export interface BookmarkedMessageItem {
  id: string
  text: string
  author?: string
  /** Dotmatrix meta such as a timestamp ("08:42") or a short id ("#A013F"). */
  meta?: string
}

export interface BookmarkedMessagesProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Messages the user has bookmarked to read again later. */
  messages?: BookmarkedMessageItem[]
  /** Heading shown above the rows. */
  label?: string
  /** Empty-state message when `messages` is empty. */
  emptyLabel?: string
  /** Fired when a row is clicked — jump to that message in the thread. */
  onJump?: (message: BookmarkedMessageItem) => void
  /** When provided, each row gets an unbookmark button. */
  onUnbookmark?: (message: BookmarkedMessageItem) => void
  children?: React.ReactNode
}
