import type * as React from "react"

export interface VideoPreviewProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Clip title shown below the thumbnail. */
  title?: string
  /** Dotmatrix meta line beside the title, e.g. "MP4 · 1280×720". */
  meta?: string
  /**
   * Status badge label. Defaults to "Playing" / "Preview" / "Ended",
   * derived from the playback state.
   */
  badge?: string
  /** Dotmatrix label centred on the offline tonal thumbnail. */
  posterLabel?: string
  /**
   * Clip length in seconds. Playback is simulated against this clock —
   * no external media is fetched. Default 96.
   */
  duration?: number
  /** Initial elapsed seconds (clamped to the duration). Default 0. */
  defaultTime?: number
  /** Controlled playing state. Omit for uncontrolled playback. */
  playing?: boolean
  /** Initial playing state when uncontrolled. Default false. */
  defaultPlaying?: boolean
  /** Fires when the play/pause toggle (or end-of-clip) changes state. */
  onPlayingChange?: (playing: boolean) => void
  /** Controlled muted state. Omit for uncontrolled mute. */
  muted?: boolean
  /** Initial muted state when uncontrolled. Default false. */
  defaultMuted?: boolean
  /** Fires when the mute toggle changes state. */
  onMutedChange?: (muted: boolean) => void
  /** Fires with the new elapsed seconds after a seek. */
  onSeek?: (time: number) => void
  /**
   * Fires on the fullscreen control. When supplied it replaces the
   * built-in `requestFullscreen()` attempt on the thumbnail surface.
   */
  onFullscreen?: () => void
  /** Custom poster content layered under the play control on the thumb. */
  children?: React.ReactNode
}
