import type * as React from "react"

export type ParticipantRole = "owner" | "admin" | "member" | "guest"

export type ParticipantTone =
  | "neutral"
  | "brand"
  | "emerald"
  | "amber"
  | "rose"
  | "sky"
  | "violet"

export interface Participant {
  name: string
  /** 1-2 character fallback shown when `src` is missing or fails to load. */
  initials?: string
  src?: string
  tone?: ParticipantTone
  role?: ParticipantRole
  /** Secondary line (title, location, status text). */
  detail?: string
}

export interface ParticipantListProps extends React.HTMLAttributes<HTMLDivElement> {
  participants?: Participant[]
  /** Header title; omit to hide the header row. */
  title?: string
  /** Empty-state message when `participants` is empty. */
  emptyLabel?: string
  /** Maximum rows before a "+N more" footer. */
  max?: number
  children?: React.ReactNode
}
