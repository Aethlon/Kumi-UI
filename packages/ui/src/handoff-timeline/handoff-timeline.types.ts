export type HandoffEventState = "pending" | "accepted" | "declined"

export interface HandoffEvent {
  id: string
  from: string
  to: string
  summary?: string
  /** Dotmatrix timestamp label, e.g. "09:41". */
  time: string
  state?: HandoffEventState
}

export interface HandoffTimelineProps {
  title?: string
  events: HandoffEvent[]
  className?: string
}
