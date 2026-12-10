import type * as React from "react"

export type RunExportFormat = "csv" | "json"

export interface RunExportProps extends Omit<React.HTMLAttributes<HTMLElement>, "onCopy"> {
  runId?: string
  formats?: RunExportFormat[]
  /** Explicit payloads; generated from `runId` when omitted. */
  payloads?: Partial<Record<RunExportFormat, string>>
  title?: string
  subtitle?: string
  initialCopyOnExport?: boolean
  onExport?: (format: RunExportFormat, payload: string) => void
  onCopy?: (format: RunExportFormat, payload: string) => void
}
