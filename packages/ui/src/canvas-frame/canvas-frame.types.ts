import type * as React from "react"

export type CanvasFrameAspect = "16/9" | "4/3" | "1/1" | "9/16"

export interface CanvasFrameProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** Frame label shown in the top-left chrome. */
  title?: string
  /** Size label shown as dotmatrix meta; derived from `aspect` when omitted. */
  dimensions?: string
  /** Aspect ratio of the page surface. */
  aspect?: CanvasFrameAspect
  /** Safe-area guides overlay, controlled when provided. */
  guides?: boolean
  defaultGuides?: boolean
  onGuidesChange?: (guides: boolean) => void
  /** Zoom percent, 50–200. The inner content scales around its centre. */
  zoom?: number
  defaultZoom?: number
  onZoomChange?: (zoom: number) => void
  disabled?: boolean
  children?: React.ReactNode
}
