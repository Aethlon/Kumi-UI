export type ApprovalFlowStepState = "done" | "current" | "upcoming" | "blocked" | "failed"

export interface ApprovalFlowStep {
  id: string
  label: string
  description?: string
  state: ApprovalFlowStepState
  time?: string
}

export interface ApprovalFlowProps {
  steps: ApprovalFlowStep[]
  title?: string
  subtitle?: string
  onAdvance?: () => void
  advanceLabel?: string
  density?: "comfortable" | "compact"
  className?: string
}
