import type * as React from "react"

import type { AgentRosterItemData } from "../agent-roster-item/agent-roster-item.types"

export type { AgentRosterItemData }

export type SwarmViewFilter = "all" | "active" | "waiting" | "done"

export interface SwarmViewProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  title?: string
  members?: AgentRosterItemData[]
  selectedName?: string
  /** Controlled filter. Omit for the built-in filter row. */
  filter?: SwarmViewFilter
  defaultFilter?: SwarmViewFilter
  showFilter?: boolean
  onFilterChange?: (filter: SwarmViewFilter) => void
  onSelect?: (member: AgentRosterItemData) => void
}
