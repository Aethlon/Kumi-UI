import type * as React from "react"

export type PresenceStatus = "online" | "away" | "busy" | "offline"

export type PresenceTone =
  | "neutral"
  | "brand"
  | "emerald"
  | "amber"
  | "rose"
  | "sky"
  | "violet"

export interface PresencePerson {
  name: string
  initials?: string
  src?: string
  tone?: PresenceTone
  status: PresenceStatus
  /** Secondary line, for example the current activity. */
  activity?: string
}

export interface PresenceListProps extends React.HTMLAttributes<HTMLDivElement> {
  people?: PresencePerson[]
  /** Header title; defaults to "Presence". */
  title?: string
  emptyLabel?: string
  /** Hide the per-status counts in the header. */
  hideCounts?: boolean
  children?: React.ReactNode
}
