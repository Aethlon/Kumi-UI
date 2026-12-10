export type EscalationSeverity = "low" | "medium" | "high" | "critical"

export interface EscalationCardProps {
  title: string
  detail?: string
  severity?: EscalationSeverity
  runId?: string
  agent?: string
  escalatedAt?: string
  assignee?: string
  reason?: string
  onAcknowledge?: () => void
  onEscalate?: () => void
  onUndo?: () => void
  density?: "comfortable" | "compact"
  className?: string
}
