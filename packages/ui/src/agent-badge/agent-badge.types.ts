import type * as React from "react"

export type AgentBadgeStatus =
  | "online"
  | "busy"
  | "running"
  | "idle"
  | "offline"
  | "paused"
  | "error"
  | "complete"

export type AgentBadgeTone =
  | "neutral"
  | "brand"
  | "sky"
  | "emerald"
  | "amber"
  | "rose"
  | "violet"
  | "cyan"
  | "orange"

export interface AgentBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * When set (and no `label`), renders the shared run-status pill for
   * this status instead of a plain tonal badge.
   */
  status?: AgentBadgeStatus
  /** Custom pill/badge text. Wins over `status` and `model` labels. */
  label?: string
  /** Model telemetry shown as dotmatrix text, e.g. "ATLAS-2". */
  model?: string
  /** Optional leading glyph (phosphor light, `size={12}`). */
  icon?: React.ReactNode
  children?: React.ReactNode
}
