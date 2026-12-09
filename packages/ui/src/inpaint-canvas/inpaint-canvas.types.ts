import type * as React from "react"

export interface InpaintPoint {
  /** Horizontal position, percent of the stage width (0–100). */
  x: number
  /** Vertical position, percent of the stage height (0–100). */
  y: number
}

export interface InpaintStroke {
  id: string
  points: InpaintPoint[]
  /** Brush diameter in px when the stroke was painted. */
  size: number
}

export interface InpaintCanvasProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Short label for the surface, e.g. "Retouch — sky". */
  title?: string
  /** Helper line under the title. */
  hint?: string
  /** Brush diameter in px. Pair with BrushTools for a slider. */
  brushSize?: number
  /** Edge hardness, 0–100. Higher is a denser mask tint. */
  hardness?: number
  /** Eraser mode: dragging removes strokes instead of adding them. */
  eraser?: boolean
  disabled?: boolean
  /** Fired whenever the stroke count changes. */
  onStrokeCountChange?: (count: number) => void
  /** Fired on Apply with the painted strokes. */
  onApply?: (strokes: InpaintStroke[]) => void
  /** Fired after Clear empties the mask. */
  onClear?: () => void
  /** Base artwork rendered under the mask. Falls back to a placeholder. */
  children?: React.ReactNode
}
