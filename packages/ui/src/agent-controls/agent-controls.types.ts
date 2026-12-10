import type * as React from "react"

import type { AgentPillStatus } from "../agent-ui"

export type AgentControlsStatus = AgentPillStatus | "stopped"

export interface AgentControlsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Display name shown beside the status pill. */
  agentName?: string
  /** Controlled status. Omit for an uncontrolled bar. */
  status?: AgentControlsStatus
  /** Initial status when uncontrolled. */
  defaultStatus?: AgentControlsStatus
  /** Dotmatrix meta line, e.g. "STEP 12 / 40". */
  stepLabel?: string
  /** Dotmatrix elapsed readout, e.g. "03:42". */
  elapsed?: string
  disabled?: boolean
  onStatusChange?: (status: AgentControlsStatus) => void
  onPause?: () => void
  onResume?: () => void
  onStop?: () => void
  onRestart?: () => void
}
