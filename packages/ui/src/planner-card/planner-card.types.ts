export type PlannerCardStepStatus = "pending" | "running" | "done" | "failed" | "blocked"

export interface PlannerCardStep {
  id: string
  title: string
  status: PlannerCardStepStatus
}

export interface PlannerCardProps {
  title?: string
  steps: PlannerCardStep[]
  /** When provided, the footer renders an "Advance next step" button. */
  onAdvanceStep?: () => void
  className?: string
}
