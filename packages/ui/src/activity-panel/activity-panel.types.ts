import type * as React from "react"

export type ActivityPanelKind = "event" | "mention" | "failure" | "success"

export interface ActivityPanelItem {
  id: string
  kind: ActivityPanelKind
  actor: string
  action: string
  time: string
  unread?: boolean
  meta?: string
}

export interface ActivityPanelProps extends React.HTMLAttributes<HTMLElement> {
  title?: string
  items?: ActivityPanelItem[]
  emptyLabel?: string
  onItemClick?: (item: ActivityPanelItem) => void
}
