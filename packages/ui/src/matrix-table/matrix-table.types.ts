import type * as React from "react"

export interface MatrixCellSelection {
  rowIndex: number
  rowLabel: string
  columnIndex: number
  columnLabel: string
  value: number | null
}

export interface MatrixTableProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Row axis labels, one per row of `values`. */
  rowLabels: string[]
  /** Column axis labels, one per column of `values`. */
  columnLabels: string[]
  /** Numeric grid aligned with the labels; `null` renders a dash cell. */
  values: (number | null)[][]
  /** Visible label and table summary. */
  label?: string
  /** First header cell text. Defaults to the empty corner label. */
  cornerLabel?: string
  /** Formats a cell value. Defaults to a locale integer. */
  formatValue?: (value: number) => string
  /**
   * How shading scales: `"global"` across the whole grid (default), or
   * `"row"` normalized within each row so rows stay comparable internally.
   */
  normalize?: "global" | "row"
  /** Fired when a cell is activated. Hover/focus highlight is internal. */
  onCellSelect?: (selection: MatrixCellSelection) => void
}
