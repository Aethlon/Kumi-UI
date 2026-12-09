import type * as React from "react"

export type AssetKind = "image" | "video" | "audio" | "file"

export interface AssetItem {
  id: string
  name: string
  kind: AssetKind
  /** Optional thumbnail URL. When missing or unloadable a flat token thumb with the kind glyph renders instead. */
  src?: string
  /** Human size, e.g. "2.4 MB". Rendered in dotmatrix. */
  size?: string
  /** Pixel dimensions for media, e.g. "1920×1080". Rendered in dotmatrix. */
  dimensions?: string
  /** Duration for audio/video, e.g. "03:12". Rendered in dotmatrix. */
  duration?: string
  /** Last-modified label, e.g. "08:42" or "2H AGO". Rendered in dotmatrix by list rows. */
  modified?: string
}

export interface AssetCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  asset: AssetItem
  selected?: boolean
  onToggleSelect?: (asset: AssetItem, selected: boolean) => void
  onPreview?: (asset: AssetItem) => void
  onDownload?: (asset: AssetItem) => void
  onDelete?: (asset: AssetItem) => void
}
