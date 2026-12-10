import type * as React from "react"

export interface WaveformProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Optional heading above the waveform. */
  title?: string
  /** Bar amplitudes 0-1. Defaults to a deterministic 48-bar sample. */
  values?: number[]
  /** Controlled playhead, 0-1. */
  progress?: number
  /** Initial playhead when uncontrolled. Default 0. */
  defaultProgress?: number
  /** Called when a bar is activated (seek). */
  onProgressChange?: (progress: number) => void
  /** Total duration in seconds; enables elapsed/total times. */
  duration?: number
  /** Playback flag; played bars pulse softly (disabled under reduced motion). */
  playing?: boolean
  /** Called when the built-in play/pause button toggles. */
  onPlayingChange?: (playing: boolean) => void
  /** Accessible name for the waveform group. */
  label?: string
  onBarHover?: (index: number, progress: number) => void
  children?: React.ReactNode
}
