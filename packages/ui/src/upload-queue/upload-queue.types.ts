import type * as React from "react"

export type UploadQueueItemStatus = "queued" | "uploading" | "paused" | "complete" | "error"

export interface UploadQueueItem {
  /** Stable unique id. */
  id: string
  /** File name shown in the row. */
  name: string
  /** Byte count (formatted for you) or a pre-formatted size string. */
  size?: number | string
  /** Per-file progress, 0–100. Clamped for display. */
  progress?: number
  /** Lifecycle state. Defaults to `progress >= 100 ? "complete" : "queued"`. */
  status?: UploadQueueItemStatus
  /** Optional secondary line under the file name. */
  detail?: string
  /** Error message shown for `status: "error"`. */
  error?: string
}

export interface UploadQueueProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Files to list. Fully controlled — no timers live in this component. */
  items: UploadQueueItem[]
  /** Called by the remove action (queued, complete, and errored rows). */
  onRemove?: (item: UploadQueueItem) => void
  /** Called by the cancel action (uploading and paused rows). */
  onCancel?: (item: UploadQueueItem) => void
  /** Called by the retry action (errored and paused rows). */
  onRetry?: (item: UploadQueueItem) => void
  /** Empty-state copy when `items` is empty. */
  emptyLabel?: string
}
