import type * as React from "react"

export interface ImageCompareSide {
  src: string
  alt: string
  label?: string
  /** CSS filter applied to this side, e.g. "grayscale(1)" for the before state. */
  filter?: string
}

export interface ImageCompareProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onSelect"
> {
  before: ImageCompareSide
  after: ImageCompareSide
  label?: string
  defaultPosition?: number
  position?: number
  onPositionChange?: (position: number) => void
  showLabels?: boolean
  aspect?: "video" | "standard" | "square"
  tone?: "default" | "quiet"
}
