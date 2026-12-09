import type * as React from "react"

/** Frame aspect ratio. `16/9` is `aspect-video`; the others are arbitrary ratios. */
export type EmbedBlockAspect = "16/9" | "4/3" | "21/9"

export interface EmbedBlockProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "defaultValue"> {
  /** Caption title shown below the frame. */
  title?: string
  /** Dotmatrix host shown under the title, e.g. "youtube.com". */
  host?: string
  /** Extra dotmatrix meta appended after the host, e.g. "12:04". */
  meta?: string
  /** Provider badge in the frame corner, e.g. "YouTube". */
  provider?: string
  /**
   * Dotmatrix label under the centre affordance. Derived from `aspect`
   * (e.g. "1920 × 1080 · 16:9") when omitted.
   */
  posterLabel?: string
  /** Frame aspect ratio. Default "16/9". */
  aspect?: EmbedBlockAspect
  /** Controlled playing state. Omit for uncontrolled playback. */
  playing?: boolean
  /** Initial playing state when uncontrolled. Default false. */
  defaultPlaying?: boolean
  /** Fires when the centre play/pause affordance toggles state. */
  onPlayingChange?: (playing: boolean) => void
  /**
   * Destination for the caption "Open" action. When supplied (and not
   * disabled) the action renders as a new-tab link; otherwise it is a
   * button that fires `onOpen`.
   */
  href?: string
  /** Fires from the caption "Open" button when no `href` link is rendered. */
  onOpen?: () => void
  /** Disables the play affordance and the caption "Open" action. */
  disabled?: boolean
  /** Custom poster/embed content layered inside the frame, under the affordance. */
  children?: React.ReactNode
}
