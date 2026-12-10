import type * as React from "react"

export interface ConversationSkeletonProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Number of placeholder messages. Defaults to `3`. */
  messages?: number
  /** Show the header placeholder. Defaults to `true`. */
  showHeader?: boolean
  /** Show the composer placeholder. Defaults to `true`. */
  showComposer?: boolean
}
