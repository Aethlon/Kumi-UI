import type * as React from "react"

import type { AgentTone } from "../agent-ui"

export type AgentIdentityStatus =
  | "online"
  | "busy"
  | "running"
  | "idle"
  | "offline"
  | "paused"
  | "error"
  | "complete"

export interface AgentIdentityProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Agent display name. Seeds the sigil when `tone` is "auto". */
  name: string
  /** Secondary line under the name, e.g. a job or team label. */
  role?: string
  /** Model label shown as dotmatrix telemetry next to the role. */
  model?: string
  /** Machine-readable code line, e.g. "#A013F". */
  code?: string
  status?: AgentIdentityStatus
  /** Sigil accent. "auto" derives a deterministic hue from `name`. */
  tone?: AgentTone
  /** Twinkle the sigil while the agent is live. */
  active?: boolean
  /** Hide the trailing status pill. @default true */
  showStatus?: boolean
  /** Trailing actions rendered after the status pill. */
  actions?: React.ReactNode
  children?: React.ReactNode
}
