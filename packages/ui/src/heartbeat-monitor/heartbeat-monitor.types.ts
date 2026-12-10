import type * as React from "react"

export type HeartbeatStatus = "live" | "stale" | "down"

export interface HeartbeatMonitorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Card heading, e.g. the monitored service. Defaults to "Heartbeat". */
  title?: string
  /** Accessible label for the pulse trace. */
  label?: string
  /** Monitor status: drives the dot, trace colour, and status word. */
  status?: HeartbeatStatus
  /** Last beat time label, dotmatrix, e.g. "08:42:17". */
  lastBeat?: string
  /** Expected interval label, display only, e.g. "every 5s". Scheduling lives with the caller. */
  intervalLabel?: string
  /** Number of pulse spikes drawn in the trace, 1-6. Defaults to 3. */
  beats?: number
  /** Footer content under the trace. */
  children?: React.ReactNode
}
