import type * as React from "react"

export interface NewMessagesDividerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Text in the center pill. Defaults to `"New messages"`. */
  label?: string
  /** Unread count appended to the pill and the separator label. */
  count?: number
  children?: React.ReactNode
}
