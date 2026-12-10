import type * as React from "react"

import type { AgentPillStatus } from "../agent-ui"

export interface SwarmGridAgent {
  name: string
  role?: string
  task?: string
  status?: AgentPillStatus
  /** Dotmatrix footer metric, e.g. "12 STEPS · $0.42". */
  metric?: string
}

export interface SwarmGridProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onSelect"> {
  agents?: SwarmGridAgent[]
  selectedName?: string
  onSelect?: (agent: SwarmGridAgent) => void
  /** Accessible list label. */
  label?: string
}
