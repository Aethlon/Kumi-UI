import type * as React from "react"

export type ComparisonValue = boolean | string | number | null

export interface ComparisonColumn {
  /** Stable id used in selections. */
  id: string
  /** Column heading, e.g. "Pro". */
  label: string
  /** Optional subheading under the label, e.g. a price. */
  sublabel?: string
  /** Marks this column as the recommended pick (badge + tinted cells). */
  highlight?: boolean
}

export interface ComparisonRow {
  /** Stable id. */
  id: string
  /** Feature label, e.g. "SSO / SAML". */
  label: string
  /** Optional group heading; consecutive rows with the same group share one header row. */
  group?: string
  /** One value per column: `true` check, `false` cross, `null` dash, otherwise text. */
  values: ComparisonValue[]
}

export interface ComparisonCellSelection {
  rowLabel: string
  columnId: string
  columnLabel: string
  value: ComparisonValue
}

export interface ComparisonTableProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Compared options as columns. */
  columns: ComparisonColumn[]
  /** Feature rows with one value per column. */
  rows: ComparisonRow[]
  /** First-column header. Defaults to "Feature". */
  featureHeader?: string
  /** Visible label and table summary. */
  label?: string
  /** Fired when a value cell is activated. */
  onCellSelect?: (selection: ComparisonCellSelection) => void
}
