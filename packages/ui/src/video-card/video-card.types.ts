import type * as React from "react"

import type { MediaItem } from "../media-card/media-card.types"

export interface VideoItem extends MediaItem {
  /** Watched percentage, 0–100. Drives the composed Progress bar and the watched badge. */
  progress?: number
}

export interface VideoCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onSelect" | "title"> {
  video: VideoItem
  playing?: boolean
  onPlayToggle?: (video: VideoItem, playing: boolean) => void
}
