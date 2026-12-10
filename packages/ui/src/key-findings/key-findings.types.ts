import type * as React from "react"

export type KeyFindingSeverity = "critical" | "high" | "medium" | "low" | "info"

export interface KeyFinding {
  /** Stable row id, rendered in dotmatrix meta when present. */
  id: string
  /** One-line finding statement. */
  title: string
  /** Supporting detail shown under the title. */
  detail?: string
  /** Severity drives the icon, label and reactive tone. */
  severity: KeyFindingSeverity
  /** Optional numeric score, shown in dotmatrix meta. */
  score?: number
  /** Optional source label, shown in dotmatrix meta. */
  source?: string
}

export interface KeyFindingsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Numbered findings in display order. */
  findings: KeyFinding[]
  /** Panel heading. Defaults to "Key findings". */
  heading?: string
  /** Supporting line under the heading. */
  description?: string
  /** Message shown when there are no findings. */
  emptyMessage?: string
}
