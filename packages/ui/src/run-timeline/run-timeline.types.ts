import type * as React from "react"

export type RunTimelineStatus = "running" | "done" | "stopped" | "idle"

export interface RunTimelineStep {
  /** Stable step identity. */
  id: string
  /** Step title shown in the timeline caption and the steps list. */
  label: string
  /** Secondary line under the label in the steps list. */
  detail?: string
  /** Display duration once done, e.g. `"1.1 s"`. Derived from `seconds` when omitted. */
  duration?: string
  /** Seconds this step takes under autoplay; also its weight on the track. */
  seconds?: number
}

export interface RunTimelineProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Card title. Pass a fragment to mute a trailing segment. */
  title?: React.ReactNode
  /** Muted line under the title, e.g. who started the run and when. */
  subtitle?: React.ReactNode
  /** Steps of the run, in order. Empty renders nothing. */
  steps: RunTimelineStep[]
  /** Controlled active step index (0-based). Omit for uncontrolled autoplay. */
  current?: number
  /** Controlled progress within the active step, 0..1. Omit for uncontrolled. */
  progress?: number
  /** Advance steps automatically (uncontrolled mode). Never starts under reduced motion. */
  autoplay?: boolean
  /** Milliseconds per step under autoplay when a step has no `seconds`. Defaults to 1400. */
  stepMs?: number
  /** Restart from the first step after finishing (autoplay only). */
  loop?: boolean
  /** Clock start as `"HH:MM:SS"`. Defaults to the time the component mounted. */
  startedAt?: string
  /** Controlled status pill. Derived from playback when omitted. */
  status?: RunTimelineStatus
  /** Footer note. Defaults to `"The run goes on if you leave this page."` */
  footNote?: React.ReactNode
  /** Show the Stop button while running. Defaults to true. */
  showStop?: boolean
  /** Fired when the Stop button is pressed. */
  onStop?: () => void
  /** Fired once when autoplay reaches the end (uncontrolled mode). */
  onFinish?: () => void
}
