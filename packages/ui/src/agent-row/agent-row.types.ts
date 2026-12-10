import type * as React from "react"

import type { AgentTone } from "../agent-ui"

export type AgentRowStatus =
  | "online"
  | "busy"
  | "running"
  | "idle"
  | "offline"
  | "paused"
  | "error"
  | "complete"

export interface AgentRowProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string
  role?: string
  /** Current task; hidden below `sm` to keep the row dense on mobile. */
  task?: string
  /** Dotmatrix telemetry on the right, e.g. "RUN #A013F · 00:04:12". */
  meta?: string
  model?: string
  status?: AgentRowStatus
  tone?: AgentTone
  /** Marks the row selected (accent well + `aria-current` when interactive). */
  selected?: boolean
  /** When provided, the main body becomes a button. */
  onSelect?: () => void
  /** Trailing actions, rendered outside the select button. */
  actions?: React.ReactNode
  children?: React.ReactNode
}
