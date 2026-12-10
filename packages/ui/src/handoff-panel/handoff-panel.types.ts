export type HandoffState = "pending" | "accepted" | "declined"

export interface HandoffPanelProps {
  fromName: string
  fromRole?: string
  toName: string
  toRole?: string
  summary: string
  /** Telemetry line, e.g. "#H-221 · 09:41". */
  meta?: string
  state?: HandoffState
  onAccept?: () => void
  onDecline?: () => void
  className?: string
}
