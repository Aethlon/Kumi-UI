import type * as React from "react"

export type GalleryTone = "sky" | "emerald" | "amber" | "rose" | "violet" | "cyan" | "orange" | "brand" | "muted"

export interface GalleryItem {
  id: string
  title: string
  caption?: string
  /** Dotmatrix telemetry, e.g. "IMG_204 · 2.4 MB". */
  meta?: string
  /** Optional image URL. When absent a matte tone tile is rendered instead. */
  src?: string
  alt?: string
  tone?: GalleryTone
}

export interface GalleryViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items?: GalleryItem[]
  selectedId?: string
  onSelect?: (id: string, item: GalleryItem) => void
  emptyTitle?: string
  emptyDescription?: string
  children?: React.ReactNode
}
