import type * as React from "react"

export interface CanvasBoardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Dotmatrix caption shown in the header, e.g. "CANVAS / 01". */
  label?: string
  /** Dotmatrix meta readout shown opposite the label. */
  meta?: string
  /** Render the 20px dot grid on the surface. Default true. */
  dotted?: boolean
  /** Show the live "SELECTED / …" readout. Default true. */
  showReadout?: boolean
  selectedId?: string | null
  defaultSelectedId?: string | null
  onSelectedChange?: (id: string) => void
  disabled?: boolean
  children?: React.ReactNode
}

export interface CanvasBoardNodeProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  nodeId: string
  label?: string
  description?: string
  /** Horizontal position as a percentage of the surface (0-100). */
  x?: number
  /** Vertical position as a percentage of the surface (0-100). */
  y?: number
  children?: React.ReactNode
}
