import type * as React from "react"

export interface KanbanColumnMetric {
  /** Stable id used for selection. */
  id: string
  /** Column label, e.g. "In progress". */
  label: string
  /** Cards currently in the column. */
  count: number
  /** Work-in-progress cap. Omit for columns without a limit (e.g. Backlog). */
  wipLimit?: number
  /** Cards completed in the period, e.g. per week. */
  throughput?: number
  /** Mean lead time in days for cards leaving this column. */
  leadTimeDays?: number
}

export interface KanbanMetricsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Column metrics in board order. */
  columns: KanbanColumnMetric[]
  /** Visible label for the board summary. */
  label?: string
  /** Shows WIP meters and limit badges. Defaults to true. */
  showWipLimit?: boolean
  /** Controlled selected column id; internal selection otherwise. */
  selectedId?: string
  /** Fired when a column header is activated. */
  onSelect?: (column: KanbanColumnMetric, index: number) => void
}
