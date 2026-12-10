import type * as React from "react"

import type { AgentPillStatus } from "../agent-ui"

export interface SubagentListItem {
  id: string
  name: string
  task: string
  status: AgentPillStatus
  progress?: number
  runId?: string
}

export interface SubagentListProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  items: SubagentListItem[]
  title?: string
  subtitle?: string
  emptyLabel?: string
  selectedId?: string
  onSelect?: (item: SubagentListItem) => void
}
