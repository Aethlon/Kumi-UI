import type * as React from "react"

import type { AgentPillStatus } from "../agent-ui"

export interface DelegationChainNode {
  id: string
  agent: string
  task: string
  status: AgentPillStatus
  runId?: string
  elapsed?: string
}

export interface DelegationChainProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  chain: DelegationChainNode[]
  title?: string
  subtitle?: string
  activeId?: string
  onSelect?: (node: DelegationChainNode, index: number) => void
}
