import type * as React from "react"

export interface LogExportProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  /** Payload copied to the clipboard / written to the downloaded file. */
  text: string
  filename?: string
  contentType?: string
  copyLabel?: string
  copiedLabel?: string
  downloadLabel?: string
  onCopy?: (text: string) => void
  onDownload?: (text: string, filename: string) => void
  disabled?: boolean
}
