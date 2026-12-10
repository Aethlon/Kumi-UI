import type { AgentPillStatus } from "../agent-ui"

export type SwarmStatusMemberStatus = AgentPillStatus

export interface SwarmStatusMember {
  id: string
  name: string
  status: SwarmStatusMemberStatus
  task?: string
}

export interface SwarmStatusProps {
  /** Heading shown above the aggregate counts. Defaults to "Swarm status". */
  label?: string
  /** Swarm members whose statuses are aggregated. */
  members: SwarmStatusMember[]
  /** Optional dotmatrix footer line (for example a last-updated timestamp). */
  meta?: string
  /** When provided, each member chip becomes a button that advances that member. */
  onAdvanceMember?: (id: string) => void
  className?: string
}
