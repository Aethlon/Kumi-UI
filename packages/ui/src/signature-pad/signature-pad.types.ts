import type * as React from "react"

export interface SignaturePadPoint {
  x: number
  y: number
}

export interface SignaturePadProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Visible label for the pad. Rendered above the canvas. */
  label?: string
  /** Optional hint shown under the canvas and linked with aria-describedby. */
  description?: string
  /** Prevents drawing, undo and clear. */
  disabled?: boolean
  /** Stroke width in canvas pixels. */
  strokeWidth?: number
  /**Called after a stroke finishes, when a stroke is undone, and on clear. */
  onStrokeCountChange?: (count: number) => void
  /** Called when the whole pad is cleared. */
  onClear?: () => void
  /** Called with the finished stroke points when the pointer is released. */
  onStrokeEnd?: (points: readonly SignaturePadPoint[]) => void
}
