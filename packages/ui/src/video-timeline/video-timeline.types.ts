import type * as React from "react"

/** Semantic reactive token a clip is colored by. Never a raw palette class. */
export type VideoTimelineClipTone =
  | "brand"
  | "sky"
  | "emerald"
  | "amber"
  | "rose"
  | "violet"
  | "cyan"
  | "orange"
  | "muted"

export type VideoTimelineClipKind = "video" | "audio" | "title" | "overlay"

/** One clip segment on a track. `start`/`end` are seconds on the timeline. */
export interface VideoTimelineClip {
  id: string
  label: string
  /** Seconds from timeline start. */
  start: number
  /** Seconds from timeline start. Clamped to `start + 0.5` minimum length. */
  end: number
  tone?: VideoTimelineClipTone
  kind?: VideoTimelineClipKind
}

/** A stacked lane of clips (e.g. V1 video, A1 audio, V2 titles). */
export interface VideoTimelineTrack {
  id: string
  label: string
  kind?: VideoTimelineClipKind
  clips: VideoTimelineClip[]
}

export interface VideoTimelineProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onChange"
> {
  /** Panel heading shown in the transport row. */
  title?: string
  /** Stacked clip tracks, top to bottom. */
  tracks: VideoTimelineTrack[]
  /** Timeline length in seconds. Defaults to the latest clip end (30 when empty). */
  duration?: number
  /** Controlled playhead position in seconds. */
  playheadTime?: number
  defaultPlayheadTime?: number
  onPlayheadChange?: (time: number) => void
  /** Controlled selected clip id. */
  selectedClipId?: string | null
  defaultSelectedClipId?: string | null
  /** Fires with the effective (post-trim) clip when a clip is picked. */
  onClipSelect?: (clip: VideoTimelineClip) => void
  /** Fires when an in/out handle moves a clip edge, clamped to the timeline. */
  onTrim?: (clipId: string, inPoint: number, outPoint: number) => void
  /** Controlled zoom multiplier (0.5–4). */
  zoom?: number
  defaultZoom?: number
  onZoomChange?: (zoom: number) => void
  disabled?: boolean
}
