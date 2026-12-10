import type * as React from "react"

export interface VideoScrubberFrame {
  id?: string
  /** Thumbnail image URL. Without one a matte placeholder tile is rendered. */
  src?: string
  alt?: string
  /** Frame label shown in the readout, e.g. a scene name. */
  label?: string
  /** Frame time in seconds. Defaults to evenly spaced across duration. */
  time?: number
}

export interface VideoScrubberProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  title?: string
  frames?: VideoScrubberFrame[]
  /** Total duration in seconds. Default 60. */
  duration?: number
  /** Controlled position in seconds. */
  position?: number
  defaultPosition?: number
  onPositionChange?: (position: number) => void
  onFrameHover?: (frame: VideoScrubberFrame, index: number) => void
  disabled?: boolean
  children?: React.ReactNode
}
