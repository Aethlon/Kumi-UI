import type * as React from "react"

export interface BrushToolsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Panel title. */
  title?: string
  /** Brush diameter in px, controlled when provided. */
  brushSize?: number
  defaultBrushSize?: number
  onBrushSizeChange?: (size: number) => void
  /** Brush edge hardness, 0–100. */
  hardness?: number
  defaultHardness?: number
  onHardnessChange?: (hardness: number) => void
  /** Eraser mode. */
  eraser?: boolean
  defaultEraser?: boolean
  onEraserChange?: (eraser: boolean) => void
  /** Fired with the full next tool state on any change. */
  onChange?: (next: { size: number; hardness: number; eraser: boolean }) => void
  canUndo?: boolean
  canRedo?: boolean
  onUndo?: () => void
  onRedo?: () => void
  disabled?: boolean
}
