import type * as React from "react"

export type ChartAxisOrientation = "x" | "y"

export interface ChartAxisTick {
  label: string
  /** Position along the axis, 0–100 (%). */
  position: number
}

export interface ChartAxisProps extends Omit<React.SVGAttributes<SVGSVGElement>, "children"> {
  orientation?: ChartAxisOrientation
  /** Explicit ticks. Takes precedence over min/max generation. */
  ticks?: ChartAxisTick[]
  min?: number
  max?: number
  tickCount?: number
  formatValue?: (value: number) => string
  /** Accessible name for the axis. */
  label?: string
  children?: React.ReactNode
}
