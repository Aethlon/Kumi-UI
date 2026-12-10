import type * as React from "react"

import type { AgentTone } from "../agent-ui"

export type AgentCardGridStatus =
  | "online"
  | "busy"
  | "running"
  | "idle"
  | "offline"
  | "paused"
  | "error"
  | "complete"

export interface AgentCardGridItem {
  id: string
  name: string
  role?: string
  /** Current task, shown in the card body (clamped to two lines). */
  task?: string
  model?: string
  /** Dotmatrix footer telemetry, e.g. "RUN #A013F · 00:04:12". */
  meta?: string
  /** 0–100; renders a progress bar when provided. */
  progress?: number
  status?: AgentCardGridStatus
  tone?: AgentTone
}

export interface AgentCardGridProps extends React.HTMLAttributes<HTMLDivElement> {
  agents?: AgentCardGridItem[]
  title?: string
  label?: string
  emptyLabel?: string
  selectedId?: string
  /** Adds a trailing "Open" ghost button per card and marks the selected card. */
  onOpen?: (agent: AgentCardGridItem) => void
  children?: React.ReactNode
}
