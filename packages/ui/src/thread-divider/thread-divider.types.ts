import type * as React from "react"

export type ThreadDividerTone =
  | "neutral"
  | "brand"
  | "emerald"
  | "amber"
  | "rose"
  | "sky"
  | "violet"

export interface ThreadDividerPerson {
  name: string
  /** 1-2 character fallback shown when `src` is missing or fails to load. */
  initials?: string
  src?: string
  tone?: ThreadDividerTone
}

export interface ThreadDividerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Thread title; defaults to "Thread". */
  label?: string
  /** Number of replies in the thread. */
  replyCount?: number
  /** Participants shown as a small avatar stack. */
  participants?: ThreadDividerPerson[]
  /** Maximum visible participants before a `+N` count. */
  maxParticipants?: number
  /** Last-active readout, for example "2m ago" (dotmatrix). */
  lastActive?: string
  /** Label for the open action. */
  openLabel?: string
  /** When provided, renders the open-thread button. */
  onOpen?: () => void
  children?: React.ReactNode
}
