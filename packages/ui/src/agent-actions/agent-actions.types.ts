import type * as React from "react"

export type AgentActionButtonVariant = "primary" | "secondary" | "ghost" | "destructive"

export interface AgentActionItem {
  id: string
  label: string
  icon?: React.ReactNode
  /** Maps onto the shared Button variants. */
  variant?: AgentActionButtonVariant
  shortcut?: string
  disabled?: boolean
  ariaLabel?: string
}

export interface AgentActionsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  actions?: AgentActionItem[]
  /** Accessible name for the toolbar. */
  label?: string
  onAction?: (id: string, action: AgentActionItem) => void
}
