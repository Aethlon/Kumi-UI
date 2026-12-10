import type * as React from "react"

export interface QuickAction {
  id: string
  label: string
  description?: string
  icon?: React.ReactNode
  disabled?: boolean
}

export interface QuickActionsProps extends React.HTMLAttributes<HTMLDivElement> {
  triggerLabel?: string
  title?: string
  actions?: QuickAction[]
  align?: "start" | "center" | "end"
  side?: "top" | "right" | "bottom" | "left"
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onAction?: (id: string, action: QuickAction) => void
}
