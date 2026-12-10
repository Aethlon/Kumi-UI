import type * as React from "react"

import type { AgentPillStatus, AgentTone } from "../agent-ui"

export interface SubagentCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  name: string
  task?: string
  status?: AgentPillStatus
  progress?: number
  runId?: string
  elapsed?: string
  parentName?: string
  tone?: AgentTone
  onOpen?: () => void
  onStop?: () => void
}
