import type * as React from "react"

export type MaskViewMode = "original" | "mask" | "overlay"

export interface MaskEditorProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  title?: string
  /** Preview mode: original art, mask only, or mask over the art. */
  mode?: MaskViewMode
  defaultMode?: MaskViewMode
  onModeChange?: (mode: MaskViewMode) => void
  /** Overlay opacity, 0–100. */
  opacity?: number
  defaultOpacity?: number
  onOpacityChange?: (opacity: number) => void
  /** Swap masked and unmasked areas in the preview. */
  inverted?: boolean
  defaultInverted?: boolean
  onInvertedChange?: (inverted: boolean) => void
  /** Share of the frame covered by the mask, 0–100. */
  coverage?: number
  disabled?: boolean
  /** Base artwork shown in the preview. */
  children?: React.ReactNode
}
