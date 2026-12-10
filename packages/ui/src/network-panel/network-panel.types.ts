import type * as React from "react"

export interface NetworkPanelRequest {
  id: string
  method: string
  url: string
  status: number
  durationMs: number
  sizeBytes?: number
  startedAt?: string
}

export interface NetworkPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  requests?: NetworkPanelRequest[]
  emptyLabel?: string
  searchPlaceholder?: string
  selectedId?: string
  onSelectRequest?: (request: NetworkPanelRequest) => void
  onClear?: () => void
  onCopyUrl?: (request: NetworkPanelRequest) => void
}
