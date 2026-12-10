import type * as React from "react"

export interface MediaPlayerBarProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onVolumeChange"
> {
  /** Media title shown at the left of the bar. */
  title?: string
  /** Secondary line (artist/episode) under the title. */
  subtitle?: string
  /** Total duration in seconds. Default 214. */
  duration?: number
  position?: number
  defaultPosition?: number
  onPositionChange?: (position: number) => void
  playing?: boolean
  defaultPlaying?: boolean
  onPlayingChange?: (playing: boolean) => void
  /** Volume 0-100. */
  volume?: number
  defaultVolume?: number
  onVolumeChange?: (volume: number) => void
  muted?: boolean
  defaultMuted?: boolean
  onMutedChange?: (muted: boolean) => void
  /** Called by the previous-track button when provided; otherwise it restarts. */
  onPrevious?: () => void
  /** Called by the next-track button when provided; otherwise it seeks to the end. */
  onNext?: () => void
  /** Show the volume group (hidden on very narrow screens regardless). Default true. */
  showVolume?: boolean
  disabled?: boolean
  children?: React.ReactNode
}
