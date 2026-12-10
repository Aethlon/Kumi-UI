import type * as React from "react"

export interface StopwatchLap {
  /** 1-based lap number. */
  index: number
  /** Elapsed time at the lap, in milliseconds. */
  elapsedMs: number
  /** Time since the previous lap, in milliseconds. */
  deltaMs: number
}

export interface StopwatchCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card heading. Defaults to `"Stopwatch"`. */
  label?: string
  /** Starting elapsed time in milliseconds. Defaults to `0`. */
  initialElapsedMs?: number
  /** Tick cadence in milliseconds. Defaults to `100`. */
  intervalMs?: number
  /** Controlled running state. */
  running?: boolean
  /** Initial running state. Defaults to `false`. */
  defaultRunning?: boolean
  /** Called whenever the running state changes. */
  onRunningChange?: (running: boolean) => void
  /** Called with each recorded lap. */
  onLap?: (lap: StopwatchLap) => void
  /** Show Start/Pause, Lap and Reset controls. Defaults to `true`. */
  showControls?: boolean
  /** Empty-state copy for the laps list. Defaults to `"No laps yet"`. */
  emptyLapsLabel?: string
}
