import type * as React from "react"

export interface SwimlaneDef {
  /** Stable id referenced by blocks. */
  id: string
  /** Lane label, e.g. "Design". */
  label: string
}

export type SwimlaneBlockStatus = "complete" | "active" | "pending" | "blocked"

export interface SwimlaneBlock {
  /** Stable id used for selection. */
  id: string
  /** Lane this block belongs to (`SwimlaneDef.id`). */
  laneId: string
  /** Block label, e.g. "Wireframes". */
  label: string
  /** Start position on the scale (numbers or percents of the range). */
  start: number
  /** End position on the scale; must be >= `start`. */
  end: number
  /** Completion 0-100 shown in the detail line. */
  progress?: number
  /** Defaults to "pending". */
  status?: SwimlaneBlockStatus
}

export interface SwimlaneChartProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Lanes rendered as rows, in order. */
  lanes: SwimlaneDef[]
  /** Work blocks placed inside their lanes. */
  blocks: SwimlaneBlock[]
  /** Visible label for the chart. */
  label?: string
  /** Scale minimum. Defaults to 0. */
  min?: number
  /** Scale maximum. Defaults to 100. */
  max?: number
  /** Formats a scale position for the ruler and detail line. Defaults to a percent. */
  formatValue?: (value: number) => string
  /** Controlled selected block id; internal selection otherwise. */
  selectedBlockId?: string
  /** Fired when a block is activated. */
  onSelect?: (block: SwimlaneBlock, lane: SwimlaneDef) => void
}
