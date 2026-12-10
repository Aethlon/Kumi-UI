import type * as React from "react"

export interface ImageGridItem {
  id: string
  src: string
  alt: string
  caption?: string
  meta?: string
}

export interface ImageGridProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onSelect"
> {
  images?: ImageGridItem[]
  label?: string
  columns?: 2 | 3 | 4
  aspect?: "square" | "standard" | "video"
  multiple?: boolean
  selectedIds?: string[]
  defaultSelectedIds?: string[]
  onSelectionChange?: (selectedIds: string[], selectedImages: ImageGridItem[]) => void
  /** Shortcut fired by holding a tile (500ms) or Shift+F10 / ContextMenu on the focused tile.
   *  The tile button itself (Enter/Space/click) remains the visible equivalent toggle. */
  onLongPress?: (image: ImageGridItem) => void
  showSelectionBadge?: boolean
}
