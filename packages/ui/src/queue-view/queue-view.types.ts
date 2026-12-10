import type * as React from "react"

export type QueueViewStatus = "running" | "paused" | "backlogged" | "idle"

export interface QueueViewQueue {
  /** Stable queue identifier. */
  id: string
  /** Queue display name. */
  name: string
  /** Jobs waiting in the queue. */
  depth: number
  /** Optional capacity used for the depth bar. */
  capacity?: number
  /** Jobs processed per minute, when known. */
  throughputPerMin?: number
  /** Stream status. Defaults to `"idle"` when depth is 0, else `"running"`. */
  status?: QueueViewStatus
}

export interface QueueViewProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card heading. Defaults to `"Queues"`. */
  title?: string
  /** Queues to render, in order. */
  queues?: QueueViewQueue[]
  /** When provided, a Drain action is shown on each non-empty queue. */
  onDrain?: (queueId: string) => void
  /** Empty-state copy. Defaults to `"No queues"`. */
  emptyLabel?: string
}
