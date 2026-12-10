import type * as React from "react"

export interface AssistantMessageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Sender name shown in the header. */
  author?: string
  /** Timestamp shown in dotmatrix type. */
  time?: string
  /** Avatar initials; derived from `author` when omitted. */
  initials?: string
  /** Show a live cursor while tokens stream in. */
  streaming?: boolean
  /** Extra footer content (latency, sources, actions, …). */
  meta?: React.ReactNode
  /** Message text. */
  children?: React.ReactNode
}
