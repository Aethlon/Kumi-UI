import type * as React from "react"

export interface TimerCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card heading. Defaults to `"Timer"`. */
  label?: string
  /** Full countdown length in milliseconds. */
  durationMs: number
  /** Starting remaining time. Defaults to `durationMs`. */
  initialRemainingMs?: number
  /** Tick cadence in milliseconds. Defaults to `1000`. */
  intervalMs?: number
  /** Controlled running state. */
  running?: boolean
  /** Initial running state. Defaults to `false`. */
  defaultRunning?: boolean
  /** Called whenever the running state changes. */
  onRunningChange?: (running: boolean) => void
  /** Fired once when the countdown reaches zero. */
  onComplete?: () => void
  /** Show Start/Pause and Reset controls. Defaults to `true`. */
  showControls?: boolean
}
