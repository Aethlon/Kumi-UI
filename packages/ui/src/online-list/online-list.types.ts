import type * as React from "react"

export type OnlineListTone =
  | "neutral"
  | "brand"
  | "emerald"
  | "amber"
  | "rose"
  | "sky"
  | "violet"

export interface OnlinePerson {
  name: string
  initials?: string
  src?: string
  tone?: OnlineListTone
  online: boolean
  /** Secondary line, for example a last-seen readout. */
  detail?: string
}

export interface OnlineListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  people?: OnlinePerson[]
  /** Header title; defaults to "Online now". */
  title?: string
  /** Controlled visibility of offline people. */
  showOffline?: boolean
  /** Initial visibility when uncontrolled. */
  defaultShowOffline?: boolean
  onShowOfflineChange?: (showOffline: boolean) => void
  /** Label for the filter switch. */
  showOfflineLabel?: string
  emptyLabel?: string
  children?: React.ReactNode
}
