import type * as React from "react"

export interface InboxPanelItem {
  id: string
  sender: string
  subject: string
  preview?: string
  time: string
  unread?: boolean
  tag?: string
}

export interface InboxPanelProps extends React.HTMLAttributes<HTMLElement> {
  title?: string
  items?: InboxPanelItem[]
  emptyLabel?: string
  onReply?: (item: InboxPanelItem) => void
  onArchive?: (item: InboxPanelItem) => void
  onMarkRead?: (item: InboxPanelItem) => void
}
