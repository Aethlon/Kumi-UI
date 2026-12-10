import type * as React from "react"

export type VerdictOutcome = "approved" | "rejected" | "needs-review" | "escalated"

export interface VerdictDecider {
  name: string
  role?: string
  initials?: string
}

export interface VerdictCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  summary: string
  outcome: VerdictOutcome
  decidedBy: VerdictDecider
  decidedAt: string
  reasons?: string[]
  confidence?: number
  defaultReasonsOpen?: boolean
}
