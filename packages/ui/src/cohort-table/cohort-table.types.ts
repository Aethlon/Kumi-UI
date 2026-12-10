import type * as React from "react"

export interface CohortRow {
  /** Stable id used for selection reports. */
  id: string
  /** Cohort label, e.g. "2026-03" or "March cohort". */
  label: string
  /** Original cohort size (users/accounts) before retention is applied. */
  size: number
  /** Retention percent per period (0-100), or `null` when not yet observed. */
  values: (number | null)[]
}

export interface CohortCellSelection {
  rowId: string
  rowLabel: string
  periodIndex: number
  periodLabel: string
  /** Retention percent, or `null` when the cell is unobserved. */
  value: number | null
}

export interface CohortTableProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Retention rows, one per cohort. */
  rows: CohortRow[]
  /** Period headers, e.g. `["W0", "W1", "W2"]`. Generated as "Period n" when omitted. */
  periods?: string[]
  /** Visible label and table summary. */
  label?: string
  /** Formats a cell value. Defaults to a percent. */
  formatValue?: (value: number) => string
  /** Fired when a retention cell is activated. */
  onCellSelect?: (selection: CohortCellSelection) => void
}
