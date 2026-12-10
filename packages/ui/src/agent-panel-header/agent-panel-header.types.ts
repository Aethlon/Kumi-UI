import type * as React from "react"

import type { AgentTone } from "../agent-ui"

export type AgentPanelHeaderStatus =
  | "online"
  | "busy"
  | "running"
  | "idle"
  | "offline"
  | "paused"
  | "error"
  | "complete"

export interface AgentPanelHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Panel title (an `h3` unless `headingLevel` is changed via children). */
  title: React.ReactNode
  subtitle?: React.ReactNode
  /** Agent name for the leading sigil; omit to render `icon` instead. */
  agentName?: string
  /** Sigil accent when `agentName` is given. */
  tone?: AgentTone
  /** Custom leading icon (phosphor light) when no `agentName`. */
  icon?: React.ReactNode
  /** Optional run-status pill beside the title area end. */
  status?: AgentPanelHeaderStatus
  /** Dotmatrix meta line, e.g. "RUN #A013F · 00:04:12". */
  meta?: string
  /** Numeric count rendered as dotmatrix metadata after the title. */
  count?: number
  /** Trailing actions (buttons, menus). */
  actions?: React.ReactNode
  /** Secondary trailing content rendered before `actions` (badges, toggles). */
  badges?: React.ReactNode
  /** Stick to the top of the scroll container with a matte well. */
  sticky?: boolean
  children?: React.ReactNode
}
