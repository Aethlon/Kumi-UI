import type * as React from "react"

export interface ChannelDividerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Channel name shown in the pill (without the leading `#`). */
  label: string
  /** Optional channel topic, truncated on narrow screens. */
  topic?: string
  /** Member count shown as dotmatrix metadata. */
  memberCount?: number
  /** Unread count shown as a badge; hidden when 0 or omitted. */
  unreadCount?: number
  /** Label for the trailing action (for example "Join"). */
  actionLabel?: string
  /** When provided, renders the trailing action button. */
  onAction?: () => void
  children?: React.ReactNode
}
