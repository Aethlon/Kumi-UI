import type * as React from "react"

export interface RunReplayMarker {
  id?: string
  /** Seconds from the start of the run. */
  at: number
  label: string
}

export interface RunReplayProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  /** Total run length in seconds. */
  durationSeconds?: number
  initialPosition?: number
  markers?: RunReplayMarker[]
  title?: string
  subtitle?: string
  onScrub?: (position: number) => void
  onPlayingChange?: (playing: boolean) => void
}
