import type * as React from "react"

import type { MediaItem } from "../media-card/media-card.types"

export interface MediaGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onSelect"> {
  items: MediaItem[]
  /** Controlled id of the playing item. Omit for single-play uncontrolled behaviour. */
  playingId?: string | null
  defaultPlayingId?: string | null
  onPlayingChange?: (id: string | null, media: MediaItem, playing: boolean) => void
  /** Shortcut fired by holding a tile (500ms) or Shift+F10 / ContextMenu on the focused tile's play button.
   *  The play button itself remains the visible equivalent control. */
  onLongPress?: (media: MediaItem) => void
  title?: string
  emptyTitle?: string
  emptyDescription?: string
}
