export type ApprovalRequestRisk = "low" | "medium" | "high"

export interface ApprovalRequestCardProps {
  title: string
  description?: string
  command?: string
  risk?: ApprovalRequestRisk
  requester: string
  requesterRole?: string
  requestedAt?: string
  agent?: string
  expiresLabel?: string
  onApprove?: () => void
  onDeny?: () => void
  onUndo?: () => void
  density?: "comfortable" | "compact"
  className?: string
}
