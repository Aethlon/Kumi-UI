import type * as React from "react"

import type { AgentTone } from "../agent-ui"

export type AgentGridStatus =
  | "online"
  | "busy"
  | "running"
  | "idle"
  | "offline"
  | "paused"
  | "error"
  | "complete"

export interface AgentGridItem {
  id: string
  name: string
  role?: string
  model?: string
  status?: AgentGridStatus
  tone?: AgentTone
}

export interface AgentGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  agents?: AgentGridItem[]
  title?: string
  label?: string
  emptyLabel?: string
  selectedId?: string
  onSelect?: (agent: AgentGridItem) => void
  children?: React.ReactNode
}
