import type * as React from "react"

export type UploadProgressStatus = "idle" | "uploading" | "paused" | "complete" | "error"

export interface UploadProgressProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Overall progress, 0–100. Values are clamped. */
  value: number
  /** Overall upload title. */
  title?: React.ReactNode
  /** Supporting copy under the title, e.g. "3 of 12 files". */
  description?: React.ReactNode
  /** Lifecycle state driving the status label. Defaults to `value >= 100 ? "complete" : "uploading"`. */
  status?: UploadProgressStatus
  /** When provided (and the upload is neither complete nor errored), a cancel button renders. */
  onCancel?: () => void
  /** Accessible label for the cancel button. */
  cancelLabel?: string
  /** Extra meta row under the bar, e.g. throughput in dotmatrix. */
  children?: React.ReactNode
}
