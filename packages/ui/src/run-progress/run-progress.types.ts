import type * as React from "react"

export type RunProgressPhaseState = "done" | "active" | "pending"

export interface RunProgressPhase {
  id?: string
  label: string
  state: RunProgressPhaseState
}

export interface RunProgressProps extends React.HTMLAttributes<HTMLElement> {
  /** Overall completion, clamped to 0–100. */
  value?: number
  /** Current phase label, e.g. "Retrieving sources". */
  phase?: string
  stepsDone?: number
  stepsTotal?: number
  /** Human ETA such as "~2 min left"; hidden when omitted. */
  etaLabel?: string
  phases?: RunProgressPhase[]
  title?: string
}
