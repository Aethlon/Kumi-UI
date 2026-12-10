import type * as React from "react"

/** Mirrors ReportCard's kind union (see ../report-card/report-card.types). */
export type ReportHeaderKind = "report" | "analysis" | "audit" | "forecast"

/** Mirrors ReportCard's status union (see ../report-card/report-card.types). */
export type ReportHeaderStatus = "ready" | "processing" | "draft"

export interface ReportHeaderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Report title, rendered as the heading. */
  title: React.ReactNode
  /** One-line standfirst under the title. */
  subtitle?: React.ReactNode
  /** Kind badge (Report / Analysis / Audit / Forecast). */
  kind?: ReportHeaderKind
  /** Lifecycle badge. Defaults to "ready". */
  status?: ReportHeaderStatus
  /** Dotmatrix meta segments: author · updated · coverage. */
  meta?: React.ReactNode[]
  /** Share button label. Button hidden when `onShare` is omitted. */
  shareLabel?: React.ReactNode
  /** Download button label. Button hidden when `onDownload` is omitted. */
  downloadLabel?: React.ReactNode
  /** Print button label. Button hidden when `onPrint` is omitted. */
  printLabel?: React.ReactNode
  /** Fired when Share is clicked. */
  onShare?: () => void
  /** Fired when Download is clicked. */
  onDownload?: () => void
  /** Fired when Print is clicked. */
  onPrint?: () => void
}
