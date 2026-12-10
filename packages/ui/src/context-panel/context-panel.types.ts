import type * as React from "react"

export interface ContextPanelShortcut {
  id: string
  label: string
  keys: string
  group?: string
}

export interface ContextPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  triggerLabel?: string
  title?: string
  description?: string
  shortcuts?: ContextPanelShortcut[]
  footerLabel?: string
  align?: "start" | "center" | "end"
  side?: "top" | "right" | "bottom" | "left"
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onAction?: (id: string, shortcut?: ContextPanelShortcut) => void
}
