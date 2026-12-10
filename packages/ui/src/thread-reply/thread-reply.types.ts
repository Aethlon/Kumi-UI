import type * as React from "react"

export interface ThreadReplyProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Parent message preview shown above the reply. */
  parentAuthor?: string
  parentText?: React.ReactNode
  /** Reply body. Takes precedence over `message`. */
  message?: React.ReactNode
  sender?: string
  time?: string
  avatarLabel?: string
  /** Count shown on the expand toggle when children are nested replies. */
  replyCount?: number
  expanded?: boolean
  defaultExpanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
  /** Nested replies, rendered under a connector when expanded. */
  children?: React.ReactNode
}
