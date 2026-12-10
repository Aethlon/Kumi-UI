import type * as React from "react"

export type ToolMessageStatus = "running" | "done" | "error"

export interface ToolMessageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Tool or function name shown in the header. */
  toolName?: string
  /** Execution state shown as a status badge. */
  status?: ToolMessageStatus
  /** Timestamp shown in dotmatrix type. */
  time?: string
  /** Whether the output starts expanded. */
  defaultOpen?: boolean
  /** Tool output text. */
  children?: React.ReactNode
}
