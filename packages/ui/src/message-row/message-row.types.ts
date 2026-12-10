import type * as React from "react"

export type MessageRowAlign = "start" | "end"

export type MessageRowBubbleVariant =
  | "default"
  | "secondary"
  | "muted"
  | "tinted"
  | "outline"
  | "ghost"
  | "destructive"

export interface MessageRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Row alignment. */
  align?: MessageRowAlign
  /** Sender name shown in the header. */
  author?: string
  /** Timestamp shown in dotmatrix type. */
  time?: string
  /** Avatar initials; derived from `author` when omitted. */
  initials?: string
  /** Custom avatar node; replaces the initials avatar. */
  avatar?: React.ReactNode
  /** Bubble surface; defaults by alignment. */
  bubbleVariant?: MessageRowBubbleVariant
  /** Footer content (status, latency, …). */
  footer?: React.ReactNode
  /** Bubble text. */
  children?: React.ReactNode
}
