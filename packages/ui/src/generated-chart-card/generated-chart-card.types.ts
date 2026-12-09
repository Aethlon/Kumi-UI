import type * as React from "react"

export interface GeneratedChartDatum {
  /** Axis label, rendered in dotmatrix under its bar. Long labels truncate. */
  label: string
  /** Bar value. Non-finite or negative values render as zero height. */
  value: number
  /** Force this bar to use the brand highlight fill. Defaults to the maximum bar. */
  highlighted?: boolean
}

export interface GeneratedChartCardProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Card heading and accessible name for the chart. */
  title: string
  /** Hand-rolled SVG bars rendered from these values. */
  data: GeneratedChartDatum[]
  /** One-line AI insight shown under the heading. */
  insight?: string
  /** Footer range label, e.g. "MAR 2–8 · SESSIONS". Rendered in dotmatrix. */
  range?: string
  /** Unit suffix appended to formatted values when no formatter is supplied. */
  unit?: string
  /** Format a bar value for tooltips, labels, and the accessible summary. */
  valueFormatter?: (value: number) => string
  /** Header badge text. Defaults to "AI". */
  badgeLabel?: string
  /** When supplied, a Regenerate button is rendered in the footer. */
  onRegenerate?: () => void
  /** Label for the regenerate action. Defaults to "Regenerate". */
  regenerateLabel?: string
  /** Disables Regenerate and marks the card busy while a new chart is produced. */
  isRegenerating?: boolean
}
