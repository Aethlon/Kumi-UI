import type * as React from "react"

export interface AudioPlayerTrack {
  /** Stable track identifier. */
  id: string
  /** Track title shown in the header and queue rows. */
  title: string
  /** Artist shown under the title. */
  artist: string
  /** Optional album shown after the artist. */
  album?: string
  /** Track length in seconds. */
  duration: number
  /** Optional artwork image URL; a music-note thumb is shown without one. */
  artworkSrc?: string
  /** Alt text for the artwork image. */
  artworkAlt?: string
}

export interface AudioPlayerCardProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onVolumeChange"
> {
  /** Tracks in play order. Defaults to a small built-in queue. */
  tracks?: AudioPlayerTrack[]
  /** Controlled current track index. */
  trackIndex?: number
  /** Initial track index when uncontrolled. */
  defaultTrackIndex?: number
  /** Called when the current track changes via transport or queue. */
  onTrackIndexChange?: (index: number, track: AudioPlayerTrack | undefined) => void
  /** Controlled simulated playback state. */
  playing?: boolean
  /** Initial simulated playback state when uncontrolled. */
  defaultPlaying?: boolean
  /** Called when play/pause toggles. */
  onPlayingChange?: (playing: boolean) => void
  /** Controlled playhead position in seconds. */
  position?: number
  /** Initial playhead position in seconds when uncontrolled. */
  defaultPosition?: number
  /** Called when the seek slider moves or the playhead advances. */
  onPositionChange?: (position: number) => void
  /** Controlled volume, 0–100. */
  volume?: number
  /** Initial volume, 0–100, when uncontrolled. */
  defaultVolume?: number
  /** Called when the volume slider moves. */
  onVolumeChange?: (volume: number) => void
  /** Controlled queue visibility. */
  queueOpen?: boolean
  /** Initial queue visibility when uncontrolled. */
  defaultQueueOpen?: boolean
  /** Called when the queue switch toggles. */
  onQueueOpenChange?: (open: boolean) => void
  /** Disables transport, sliders, queue rows and the queue switch. */
  disabled?: boolean
  /** Optional footer content rendered below the queue. */
  children?: React.ReactNode
}
