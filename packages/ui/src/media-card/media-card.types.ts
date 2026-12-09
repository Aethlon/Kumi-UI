import type * as React from "react"

export interface MediaItem {
  id: string
  title: string
  /** Thumbnail URL. Missing/unloadable falls back to a flat muted thumb with the play glyph. */
  src?: string
  /** Duration label rendered in dotmatrix, e.g. "12:34". */
  duration?: string
  /** Duration in seconds, when a countdown/remaining time is needed (`video-card`). */
  durationSeconds?: number
  /** Secondary meta line in dotmatrix, e.g. "18K VIEWS · 2D AGO". */
  meta?: string
  creator?: string
  creatorInitials?: string
}

export interface MediaCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onSelect" | "title"> {
  media: MediaItem
  /** Controlled playing state. Omit to let the card toggle itself. */
  playing?: boolean
  onPlayToggle?: (media: MediaItem, playing: boolean) => void
}
