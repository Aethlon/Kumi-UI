import type { AgentPillStatus } from "../agent-ui"

export type SwarmPanelMemberStatus = AgentPillStatus

export interface SwarmPanelMember {
  id: string
  name: string
  role: string
  status: SwarmPanelMemberStatus
  /** Current task, shown as secondary copy under the member name. */
  task?: string
  /** Dotmatrix telemetry line (for example a run id or elapsed time). */
  meta?: string
}

export interface SwarmPanelProps {
  title?: string
  subtitle?: string
  members: SwarmPanelMember[]
  /** When provided, each member row gets an advance button. */
  onAdvanceMember?: (id: string) => void
  className?: string
}
