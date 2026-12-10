import type * as React from "react"

export interface ChartZoomProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Bar values shown in the viewport. */
  data?: number[]
  /** Optional caption per point; falls back to the 1-based index. */
  labels?: string[]
  /** Accessible name for the chart region. */
  label?: string
  /** Controlled zoom factor, 1 (fit) to 4. */
  zoom?: number
  /** Initial zoom when uncontrolled. */
  defaultZoom?: number
  /** Called when zoom changes through the controls. */
  onZoomChange?: (zoom: number) => void
  /** Maximum zoom factor. Defaults to 4. */
  maxZoom?: number
  /** Disables zoom, pan and reset controls. */
  disabled?: boolean
}
