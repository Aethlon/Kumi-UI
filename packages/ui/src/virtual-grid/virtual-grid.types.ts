import type * as React from "react"

export interface VirtualGridColumn {
  key: string
  label: string
  align?: "left" | "right" | "center"
}

export interface VirtualGridRowData {
  id: string
  values: Record<string, React.ReactNode>
}

export interface VirtualGridLabels {
  showing?: string
}

export interface VirtualGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: VirtualGridColumn[]
  rows?: VirtualGridRowData[]
  /** Measured row height in px used for windowing. Defaults to 37. */
  rowHeight?: number
  /** Viewport height in px. Defaults to 320. */
  height?: number
  /** Extra rows rendered beyond the viewport on each side. Defaults to 8. */
  overscan?: number
  caption?: React.ReactNode
  labels?: VirtualGridLabels
  emptyMessage?: React.ReactNode
}
