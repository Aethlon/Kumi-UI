import type * as React from "react"

import type { AgentPillStatus } from "../agent-ui"

export interface AgentRosterItemData {
  name: string
  role?: string
  task?: string
  status?: AgentPillStatus
  /** Dotmatrix model id shown on wider rows. */
  model?: string
}

export interface AgentRosterItemProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onSelect"> {
  agent: AgentRosterItemData
  selected?: boolean
  /** When provided the row becomes a button and fires onSelect. */
  onSelect?: (agent: AgentRosterItemData) => void
}
