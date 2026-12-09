import type * as React from "react"

export interface ArtboardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  title?: string
  /** Frame size label shown in the header, e.g. "1920 × 1080". */
  dimensions?: string
  /** Show top and left rulers. */
  rulers?: boolean
  /** Zoom percent, 25–400. The canvas scales to fit between 35% and 100% width. */
  zoom?: number
  defaultZoom?: number
  onZoomChange?: (zoom: number) => void
  disabled?: boolean
  children?: React.ReactNode
}
