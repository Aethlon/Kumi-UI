import type * as React from "react"

export interface PinnedMessageItem {
  id: string
  text: string
  author?: string
  /** Dotmatrix meta such as a timestamp ("08:42") or a short id ("#A013F"). */
  meta?: string
}

export interface PinnedMessagesProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Messages pinned to the top of the conversation. */
  messages?: PinnedMessageItem[]
  /** Heading shown above the rows. */
  label?: string
  /** Empty-state message when `messages` is empty. */
  emptyLabel?: string
  /** Fired when a row is clicked — jump to that message in the thread. */
  onJump?: (message: PinnedMessageItem) => void
  /** When provided, each row gets an unpin button. */
  onUnpin?: (message: PinnedMessageItem) => void
  children?: React.ReactNode
}
