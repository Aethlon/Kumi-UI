import type * as React from "react"

export type MapTone = "sky" | "emerald" | "amber" | "rose" | "violet" | "cyan" | "orange" | "brand" | "muted"

export interface MapPin {
  id: string
  label: string
  /** Horizontal position, 0–100 (% of the surface). */
  x: number
  /** Vertical position, 0–100 (% of the surface). */
  y: number
  /** Dotmatrix value shown in the label chip, e.g. "12.4k". */
  value?: string
  /** Dotmatrix telemetry, e.g. "SECTOR 04". */
  meta?: string
  tone?: MapTone
}

export interface MapViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  pins?: MapPin[]
  selectedId?: string
  onSelect?: (id: string, pin: MapPin) => void
  /** Show label chips under pins. Default true. */
  showLabels?: boolean
  /** Draw the dashed route through pins in array order. Default true. */
  showRoute?: boolean
  emptyTitle?: string
  emptyDescription?: string
  children?: React.ReactNode
}
