import type * as React from "react"

import type { AgentPillStatus } from "../agent-ui"

export interface AgentSwarmMember {
  name: string
  role?: string
  status?: AgentPillStatus
}

export interface AgentSwarmProps extends React.HTMLAttributes<HTMLElement> {
  /** Swarm title. */
  name?: string
  description?: string
  members?: AgentSwarmMember[]
  selectedName?: string
  onSelectMember?: (member: AgentSwarmMember) => void
  /** Footer slot, e.g. an AgentControls bar or AgentActions cluster. */
  footer?: React.ReactNode
}
