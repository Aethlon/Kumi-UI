import type * as React from "react"

import type { AgentPillStatus } from "../agent-ui"

export interface AgentFleetItemData {
  name: string
  role?: string
  status?: AgentPillStatus
  /** Host or runner label, e.g. "gpu-07". */
  host?: string
  /** Agent/runtime version, e.g. "v1.4.2". */
  version?: string
  /** Uptime readout, e.g. "06:12:44". */
  uptime?: string
  /** Load percentage 0–100, rendered as a meter. */
  load?: number
}

export interface AgentFleetItemProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onSelect"> {
  agent: AgentFleetItemData
  selected?: boolean
  onSelect?: (agent: AgentFleetItemData) => void
}
