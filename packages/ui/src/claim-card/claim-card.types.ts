import type * as React from "react"

export type ClaimVerdict = "supported" | "refuted" | "contested" | "unverified"

export interface ClaimCardProps extends React.HTMLAttributes<HTMLDivElement> {
  claim: string
  verdict: ClaimVerdict
  supportCount: number
  opposeCount?: number
  confidence?: number
  rationale?: string
  sources?: string[]
}
