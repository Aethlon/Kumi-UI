import type * as React from "react"

export type OutputPaneTone = "default" | "success" | "error" | "muted"

export interface OutputPaneLine {
  id?: string
  text: string
  tone?: OutputPaneTone
}

export interface OutputPaneProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClear"> {
  /** Plain strings render as default-tone stdout lines. */
  lines?: (string | OutputPaneLine)[]
  title?: string
  /** Renders the Clear action when provided; the pane never mutates lines itself. */
  onClear?: () => void
  clearLabel?: string
  emptyText?: string
}
