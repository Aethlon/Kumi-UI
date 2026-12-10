import type * as React from "react"

export type RecommendationLevel = "high" | "medium" | "low"
export type RecommendationHorizon = "now" | "next" | "later"

export interface RecommendationCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  summary: string
  impact: RecommendationLevel
  effort: RecommendationLevel
  confidence?: number
  horizon?: RecommendationHorizon
  expectedBenefit?: string
  owner?: string
  onAccept?: () => void
  onDismiss?: () => void
}
