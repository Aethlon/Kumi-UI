import type * as React from "react"

export type AgentPresenceValue = "online" | "idle" | "busy" | "offline"

export interface AgentPresenceProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Connectivity state (distinct from run status). */
  presence?: AgentPresenceValue
  /** Overrides the default connectivity label. */
  label?: string
  /** Secondary detail, e.g. "last seen 08:42" — rendered muted. */
  detail?: string
  /** Hide the text label, keeping dot + screen-reader label. @default false */
  dotOnly?: boolean
  children?: React.ReactNode
}
