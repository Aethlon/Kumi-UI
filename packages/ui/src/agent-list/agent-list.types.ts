import type * as React from "react"

import type { AgentTone } from "../agent-ui"

export type AgentListStatus =
  | "online"
  | "busy"
  | "running"
  | "idle"
  | "offline"
  | "paused"
  | "error"
  | "complete"

export interface AgentListItem {
  id: string
  name: string
  role?: string
  /** Current task line, truncated in the row. */
  task?: string
  /** Dotmatrix model telemetry, e.g. "ATLAS-2". */
  model?: string
  status?: AgentListStatus
  tone?: AgentTone
}

export interface AgentListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  agents?: AgentListItem[]
  /** Header title; count renders beside it as dotmatrix metadata. */
  title?: string
  /** Accessible label for the list. Defaults to `title` or "Agents". */
  label?: string
  emptyLabel?: string
  selectedId?: string
  /** When provided, rows become buttons and report the tapped agent. */
  onSelect?: (agent: AgentListItem) => void
  children?: React.ReactNode
}
