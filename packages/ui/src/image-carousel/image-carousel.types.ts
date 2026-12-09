import type * as React from "react"

export interface ImageCarouselItem {
  id?: string
  src: string
  alt: string
  caption?: string
  meta?: string
}

export interface ImageCarouselProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue"
> {
  images?: ImageCarouselItem[]
  label?: string
  defaultIndex?: number
  index?: number
  onIndexChange?: (index: number, image: ImageCarouselItem) => void
  autoplayMs?: number
  showCaption?: boolean
  aspect?: "video" | "standard" | "wide"
  tone?: "default" | "quiet"
}
