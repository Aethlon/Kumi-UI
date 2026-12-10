import type * as React from "react"

export interface NotificationPanelItem {
  id: string
  title: string
  description?: string
  time: string
  unread?: boolean
}

export interface NotificationPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  triggerLabel?: string
  title?: string
  items?: NotificationPanelItem[]
  emptyLabel?: string
  align?: "start" | "center" | "end"
  side?: "top" | "right" | "bottom" | "left"
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onItemClick?: (item: NotificationPanelItem) => void
  onMarkRead?: (id: string, item: NotificationPanelItem) => void
  onMarkAllRead?: (items: NotificationPanelItem[]) => void
}
