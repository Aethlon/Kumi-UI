export type ApproverState = "approved" | "waiting" | "pending" | "denied" | "skipped"

export interface Approver {
  id: string
  name: string
  role?: string
  state: ApproverState
  time?: string
  note?: string
}

export interface ApprovalChainProps {
  approvers: Approver[]
  title?: string
  subtitle?: string
  onApprove?: (id: string) => void
  onDeny?: (id: string) => void
  density?: "comfortable" | "compact"
  className?: string
}
