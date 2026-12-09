import type * as React from "react"

export interface ImagePreviewItem {
  id?: string
  src: string
  alt: string
  caption?: string
  meta?: string
}

export interface ImagePreviewProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue"
> {
  images?: ImagePreviewItem[]
  label?: string
  defaultIndex?: number
  index?: number
  onIndexChange?: (index: number, image: ImagePreviewItem) => void
  showCaption?: boolean
  showCounter?: boolean
  zoomable?: boolean
  aspect?: "video" | "standard" | "square" | "auto"
  tone?: "default" | "quiet"
}
