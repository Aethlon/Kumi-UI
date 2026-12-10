import type { AgentPillStatus } from "../agent-ui"

export type OrchestratorStatusValue = AgentPillStatus

export interface OrchestratorStatusProps {
  /** Orchestrator agent name; drives the AgentMark sigil. */
  name?: string
  role?: string
  status: OrchestratorStatusValue
  activeDelegations: number
  completedDelegations: number
  queuedDelegations: number
  /** Optional 0–100 override; derived from delegation counts when omitted. */
  progress?: number
  /** Optional dotmatrix footer line (for example a run id or timestamp). */
  meta?: string
  className?: string
}
