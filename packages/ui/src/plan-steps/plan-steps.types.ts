export type PlanStepState = "done" | "running" | "pending" | "blocked"

export interface PlanStep {
  id: string
  label: string
  state: PlanStepState
  /** Telemetry detail shown at the row end, e.g. "0.8s" or a tool name. */
  detail?: string
}

export interface PlanStepsProps {
  title?: string
  steps: PlanStep[]
  /** Makes done/pending steps toggleable (controlled by the caller). */
  onStepToggle?: (id: string, done: boolean) => void
  className?: string
}
