import type * as React from "react"

export type CanvasTool = "select" | "brush" | "eraser" | "hand" | "text" | "shapes"

export interface CanvasToolbarProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Active tool, controlled when provided. */
  tool?: CanvasTool
  defaultTool?: CanvasTool
  onToolChange?: (tool: CanvasTool) => void
  /** Zoom percent, 25–400. */
  zoom?: number
  defaultZoom?: number
  onZoomChange?: (zoom: number) => void
  canUndo?: boolean
  canRedo?: boolean
  onUndo?: () => void
  onRedo?: () => void
  onSave?: () => void
  onExport?: () => void
  disabled?: boolean
}
