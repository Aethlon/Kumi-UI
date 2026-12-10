import type * as React from "react"

export interface PivotRowDef {
  /** Row label, e.g. "Enterprise". */
  label: string
  /** One value per column; `null` renders a dash and is excluded from totals. */
  values: (number | null)[]
}

export interface PivotGroupDef {
  /** Group header label, e.g. "North America". */
  label: string
  /** Rows belonging to this group. */
  rows: PivotRowDef[]
}

export interface PivotCellSelection {
  groupLabel: string
  rowLabel: string
  columnIndex: number
  columnLabel: string
  value: number | null
}

export interface PivotTableProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Grouped rows; each group totals into the footer. */
  groups: PivotGroupDef[]
  /** Column headers, one per value position. */
  columns: string[]
  /** First-column header. Defaults to "Segment". */
  rowHeader?: string
  /** Visible label and table summary. */
  label?: string
  /** Formats a numeric cell. Defaults to a locale integer. */
  formatValue?: (value: number) => string
  /** Fired when a value cell is activated. */
  onCellSelect?: (selection: PivotCellSelection) => void
}
