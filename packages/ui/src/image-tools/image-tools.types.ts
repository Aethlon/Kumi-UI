import type * as React from "react"

export interface ImageToolsAdjustments {
  brightness: number
  contrast: number
  saturation: number
  blur: number
}

export interface ImageToolsProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue"
> {
  src: string
  alt: string
  label?: string
  adjustments?: ImageToolsAdjustments
  defaultAdjustments?: Partial<ImageToolsAdjustments>
  onAdjustmentsChange?: (adjustments: ImageToolsAdjustments, filter: string) => void
  onApply?: (adjustments: ImageToolsAdjustments, filter: string) => void
  showPresets?: boolean
  showReadout?: boolean
  aspect?: "video" | "standard" | "square"
  tone?: "default" | "quiet"
}
