import type * as React from "react"

export type AgentStatusValue =
  | "online"
  | "busy"
  | "running"
  | "idle"
  | "offline"
  | "paused"
  | "error"
  | "complete"

export interface AgentStatusProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "defaultValue"> {
  /** Run state. Drives dot hue, pill tone and default label. */
  status?: AgentStatusValue
  /** Overrides the default label for `status`. */
  label?: string
  children?: React.ReactNode
}
