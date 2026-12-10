import type * as React from "react"

export interface EditedMessageHistoryItem {
  id?: string
  text: React.ReactNode
  time?: string
}

export interface EditedMessageProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Current message body. Takes precedence over `children` when set together with children? children wins. */
  message?: React.ReactNode
  /** Previous versions, newest first. */
  history?: EditedMessageHistoryItem[]
  /** Controlled history visibility. */
  showHistory?: boolean
  /** Uncontrolled initial history visibility. */
  defaultShowHistory?: boolean
  onShowHistoryChange?: (show: boolean) => void
  /** Label beside the body, e.g. "(edited)". */
  editedLabel?: string
  sender?: string
  /** Dotmatrix timestamp, e.g. "08:43". */
  time?: string
  avatarLabel?: string
  align?: "start" | "end"
  children?: React.ReactNode
}
