import type * as React from "react"

export interface NetworkLogEntry {
  id: string
  method: string
  url: string
  status: number
  durationMs: number
  timestamp: string
  sizeBytes?: number
}

export type NetworkLogFilter = "ALL" | "2xx" | "3xx" | "4xx" | "5xx"

export interface NetworkLogProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  entries?: NetworkLogEntry[]
  emptyLabel?: string
  onSelectEntry?: (entry: NetworkLogEntry) => void
}
