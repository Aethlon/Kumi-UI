export type ApprovalDecisionKind = "approved" | "denied" | "expired" | "pending"

export interface ApprovalDecision {
  id: string
  title: string
  decision: ApprovalDecisionKind
  actor: string
  role?: string
  time: string
  detail?: string
}

export interface ApprovalHistoryProps {
  decisions: ApprovalDecision[]
  title?: string
  subtitle?: string
  onSelect?: (decision: ApprovalDecision) => void
  density?: "comfortable" | "compact"
  className?: string
}
