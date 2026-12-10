import type * as React from "react"

export interface UnreadDividerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of unread messages below the divider. */
  count?: number
  /** Label shown when `count` is 0 or omitted. */
  label?: string
  /** Accessible name for the mark-read action. */
  markReadLabel?: string
  /** When provided and `count > 0`, renders a "Mark read" action. */
  onMarkRead?: () => void
  /** Custom pill content; replaces the generated unread label. */
  children?: React.ReactNode
}
