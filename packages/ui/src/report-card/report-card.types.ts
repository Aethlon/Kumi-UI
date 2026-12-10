import type * as React from "react"

export type ReportKind = "report" | "analysis" | "audit" | "forecast"

export type ReportStatus = "ready" | "processing" | "draft"

export interface ReportCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Report title. */
  title: React.ReactNode
  /** One-line description. */
  description?: React.ReactNode
  /** Document kind shown as a Badge. Defaults to "report". */
  kind?: ReportKind
  /** Lifecycle badge. Defaults to "ready". */
  status?: ReportStatus
  /** Dotmatrix meta segments: author · updated · size/pages. */
  meta?: React.ReactNode[]
  /** Open button label. Hidden when `onOpen` is omitted. */
  openLabel?: React.ReactNode
  /** Download button label. Hidden when `onDownload` is omitted. */
  downloadLabel?: React.ReactNode
  /** Fired when Open is clicked (also disables it while processing). */
  onOpen?: () => void
  /** Fired when Download is clicked. */
  onDownload?: () => void
}
