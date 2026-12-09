import type * as React from "react"

export interface BeforeAfterSide {
  src: string
  alt: string
  label?: string
  /** CSS filter applied to this side, e.g. "blur(2px)" for the before state. */
  filter?: string
}

export interface BeforeAfterSliderProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue"
> {
  before: BeforeAfterSide
  after: BeforeAfterSide
  label?: string
  defaultValue?: number
  value?: number
  onValueChange?: (value: number) => void
  step?: number
  showLabels?: boolean
  aspect?: "video" | "standard" | "square"
  tone?: "default" | "quiet"
}
