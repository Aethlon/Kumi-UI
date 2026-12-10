import type * as React from "react"

export interface QueryResultRow {
  /** Stable row id. */
  id: string
  /** Result label (first column). */
  label: string
  /** Result value; numbers are locale-grouped, strings render as given. */
  value: number | string
  /** Confidence 0–1 rendered as a meter plus dotmatrix percent. */
  confidence: number
  /** Optional secondary line under the label, e.g. a segment or cohort. */
  meta?: string
}

export interface QueryResultCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Result rows in display order. */
  rows: QueryResultRow[]
  /** Panel heading. Defaults to "Query results". */
  heading?: string
  /** The natural-language query behind the rows, shown in dotmatrix. */
  query?: string
  /** Footer caption after the computed row/confidence summary. */
  footerCaption?: string
  /** Message shown when `rows` is empty. */
  emptyMessage?: string
}
