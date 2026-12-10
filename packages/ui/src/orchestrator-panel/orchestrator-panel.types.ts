import type { AgentPillStatus } from "../agent-ui"

export type OrchestratorDelegationStatus = AgentPillStatus

export interface OrchestratorDelegation {
  id: string
  title: string
  /** Assignee agent name; drives the deterministic AgentMark sigil. */
  assignee: string
  status: OrchestratorDelegationStatus
  /** Dotmatrix dispatch line (for example "DSP-1042 · 08:12"). */
  dispatchedAt?: string
}

export interface OrchestratorPanelProps {
  title?: string
  subtitle?: string
  delegations: OrchestratorDelegation[]
  /** When provided, each delegation row gets an advance button. */
  onAdvanceDelegation?: (id: string) => void
  className?: string
}
