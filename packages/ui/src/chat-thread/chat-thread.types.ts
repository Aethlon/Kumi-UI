import type * as React from "react"

export interface ChatThreadProps extends React.HTMLAttributes<HTMLElement> {
  /** Reply rows rendered indented under the parent. */
  replies?: React.ReactNode
  /** Reply count shown on the toggle; derived label when omitted. */
  replyCount?: number
  /** Controlled open state. */
  open?: boolean
  /** Initial open state for uncontrolled use. */
  defaultOpen?: boolean
  /** Fires when the toggle changes state. */
  onOpenChange?: (open: boolean) => void
  /** Parent message(s). */
  children?: React.ReactNode
}
