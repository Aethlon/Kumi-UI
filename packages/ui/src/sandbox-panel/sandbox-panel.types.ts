import type * as React from "react"

import type { AgentPillStatus } from "../agent-ui"

export type SandboxNetwork = "isolated" | "restricted" | "open"

export interface SandboxPanelProps extends React.HTMLAttributes<HTMLElement> {
  name?: string
  environment?: string
  status?: AgentPillStatus
  cpuLimit?: string
  memoryLimit?: string
  diskLimit?: string
  timeoutMinutes?: number
  network?: SandboxNetwork
  allowedTools?: string[]
  onNetworkChange?: (network: SandboxNetwork) => void
}
