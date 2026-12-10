import type * as React from "react"

export type DecisionStatus = "implemented" | "proposed" | "superseded"

export interface DecisionAlternative {
  id: string
  label: string
  tradeoff: string
  chosen?: boolean
}

export interface DecisionOwner {
  name: string
  role?: string
  initials?: string
}

export interface DecisionCardProProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The question that was decided. */
  title: string
  chosen: string
  rationale: string
  alternatives?: DecisionAlternative[]
  consequences?: string[]
  owner: DecisionOwner
  decidedAt: string
  status?: DecisionStatus
  defaultAlternativesOpen?: boolean
}
