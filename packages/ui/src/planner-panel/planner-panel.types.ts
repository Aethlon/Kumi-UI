export type PlannerPanelStepStatus = "pending" | "running" | "done" | "failed" | "blocked"

export interface PlannerPanelStep {
  id: string
  title: string
  status: PlannerPanelStepStatus
  /** Owning agent name; drives the AgentMark sigil when present. */
  owner?: string
  /** Dotmatrix telemetry line (for example an estimate or elapsed time). */
  meta?: string
}

export interface PlannerPanelProps {
  title?: string
  subtitle?: string
  steps: PlannerPanelStep[]
  /** When provided, each step row gets an advance button. */
  onAdvanceStep?: (id: string) => void
  className?: string
}
