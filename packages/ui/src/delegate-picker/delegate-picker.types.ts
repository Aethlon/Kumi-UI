import type * as React from "react"

import type { AgentPillStatus } from "../agent-ui"

export interface DelegatePickerAgent {
  id: string
  name: string
  role: string
  description?: string
  status?: AgentPillStatus
  available?: boolean
}

export interface DelegatePickerProps extends Omit<React.HTMLAttributes<HTMLElement>, "defaultValue" | "onSelect" | "onChange">{
  agents: DelegatePickerAgent[]
  value?: string
  defaultValue?: string
  label?: string
  searchPlaceholder?: string
  emptyLabel?: string
  onChange?: (agent: DelegatePickerAgent) => void
}
