import type * as React from "react"

import type { AgentPillStatus } from "../agent-ui"

export interface ChildRunRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onSelect"> {
  name: string
  task?: string
  status: AgentPillStatus
  /** Nesting depth; 0 is a root run, each level indents further. */
  depth?: number
  runId?: string
  elapsed?: string
  progress?: number
  onOpen?: () => void
}
