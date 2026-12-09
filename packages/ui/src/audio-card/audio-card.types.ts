import type * as React from "react"

export interface AudioCardProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "title" | "onSeek" | "onEnded" | "defaultValue"
  > {
  /** Track title shown beside the play control. */
  title: string
  /** Secondary line under the title, e.g. artist or source. */
  subtitle?: string
  /** Kind label rendered in the badge, e.g. "Voice note", "Track", "Generated". */
  kind?: string
  /**
   * Waveform amplitudes, each clamped to 0..1. Rendered as bars; bars up to
   * the current position use the brand token, the rest stay muted.
   * Falls back to a deterministic built-in pattern when omitted or empty.
   */
  waveform?: readonly number[]
  /** Total duration in seconds. Times render in font-dotmatrix. */
  duration?: number
  /** Controlled playing state. Omit for simulated internal playback. */
  playing?: boolean
  /** Initial playing state for uncontrolled use. */
  defaultPlaying?: boolean
  /** Controlled current position in seconds. */
  currentTime?: number
  /** Initial position in seconds for uncontrolled use. */
  defaultCurrentTime?: number
  /** Fires when the play/pause toggle or end-of-track changes playing state. */
  onPlayingChange?: (playing: boolean) => void
  /** Fires on every simulated tick and seek with the new position in seconds. */
  onCurrentTimeChange?: (currentTime: number) => void
  /** Fires when the user seeks by clicking the waveform or using the keyboard. */
  onSeek?: (currentTime: number) => void
  /** Fires once when simulated playback reaches the end of the track. */
  onEnded?: () => void
  /** Disables the play control and waveform seeking. */
  disabled?: boolean
  /** Optional footer content rendered under the time row. */
  children?: React.ReactNode
}
