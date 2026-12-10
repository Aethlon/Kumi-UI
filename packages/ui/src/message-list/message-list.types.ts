import type * as React from "react"

export interface MessageListProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Keep the scroll position pinned to the newest message. */
  stickToBottom?: boolean
  /** Accessible name for the log region. */
  label?: string
  /** Placeholder shown when there are no messages. */
  emptyLabel?: string
  /** Message rows. */
  children?: React.ReactNode
}
