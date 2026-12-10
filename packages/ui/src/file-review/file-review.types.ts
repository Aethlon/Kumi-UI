import type * as React from "react"

export type FileReviewStatus = "pending" | "approved" | "rejected"

export interface FileReviewItem {
  id: string
  name: string
  /** Human-readable size or type note, shown in the dotmatrix face. */
  meta?: string
  status?: FileReviewStatus
}

export interface FileReviewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Visible label for the review list. */
  label?: string
  /** Controlled files. */
  value?: FileReviewItem[]
  /** Initial files for uncontrolled use. */
  defaultValue?: FileReviewItem[]
  onValueChange?: (items: FileReviewItem[]) => void
  /** Fired when a single file is approved or rejected. */
  onStatusChange?: (item: FileReviewItem, status: Exclude<FileReviewStatus, "pending">) => void
  disabled?: boolean
}
