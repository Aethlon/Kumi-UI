import type * as React from "react"

import type { AgentPillStatus, AgentTone } from "../agent-ui"

export interface AgentProfileMeta {
  label: string
  value: React.ReactNode
  detail?: string
}

export interface AgentProfileProps extends React.HTMLAttributes<HTMLElement> {
  name: string
  role?: string
  description?: string
  status?: AgentPillStatus
  /** Image source; falls back to initials, then to the AgentMark sigil. */
  avatarSrc?: string
  /** AgentMark tone. Defaults to deterministic "auto" from the name. */
  tone?: AgentTone
  /** Dotmatrix id shown under the name, e.g. "#A013F". */
  idLabel?: string
  /** Telemetry cells rendered as a strip below the header. */
  meta?: AgentProfileMeta[]
  /** Header-right slot, e.g. an AgentMenu or AgentActions cluster. */
  actions?: React.ReactNode
}
