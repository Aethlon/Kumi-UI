import * as React from "react"

import { RecommendationCard } from "@kumi/ui/recommendation-card"

const RECOMMENDATIONS = [
  {
    title: "Add hold checks to purge runbooks",
    summary: "Every purge job should verify the legal-hold flag before deleting anything.",
    impact: "high" as const,
    effort: "low" as const,
    confidence: 78,
    horizon: "now" as const,
    expectedBenefit: "Removes the last manual step before the Q3 audit.",
    owner: "Platform",
  },
  {
    title: "Backfill consent receipts for legacy rows",
    summary: "1,204 rows predate receipt capture; backfill from the signup event log.",
    impact: "medium" as const,
    effort: "high" as const,
    confidence: 61,
    horizon: "later" as const,
    expectedBenefit: "Closes the only open evidence gap flagged by counsel.",
    owner: "Growth",
  },
]

export function RecommendationCardExample() {
  const [accepted, setAccepted] = React.useState<string[]>([])

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      {RECOMMENDATIONS.map((item) => (
        <RecommendationCard
          key={item.title}
          {...item}
          onAccept={() => setAccepted((prev) => [...prev, item.title])}
        />
      ))}
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground">
        {accepted.length} ACCEPTED THIS SESSION
      </p>
    </div>
  )
}

export default RecommendationCardExample
