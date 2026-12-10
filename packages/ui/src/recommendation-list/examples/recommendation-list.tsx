import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RecommendationList, type RecommendationItem } from "@kumi/ui/recommendation-list"

const ITEMS: RecommendationItem[] = [
  {
    id: "cache",
    title: "Cache the usage query for 60s",
    rationale: "The dashboard re-runs this on every interaction.",
    impact: "high",
    confidence: 92,
    effort: "2h",
    category: "Performance",
  },
  {
    id: "archive",
    title: "Archive reports older than 90 days",
    rationale: "Shrinks the report index and speeds up search.",
    impact: "medium",
    confidence: 78,
    effort: "1h",
    category: "Storage",
  },
  {
    id: "alerts",
    title: "Group low-severity alerts into a daily digest",
    rationale: "Most alerts need no same-day action.",
    impact: "low",
    confidence: 64,
    effort: "30m",
    category: "Noise",
  },
]

export default function RecommendationListExample() {
  const [applied, setApplied] = React.useState<string[]>([])
  const [runId, setRunId] = React.useState(0)

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <RecommendationList
        key={runId}
        title="Recommended next moves"
        subtitle="Ranked by expected impact. Select to compare, apply to act."
        items={ITEMS}
        onApply={(item) =>
          setApplied((prev) =>
            prev.includes(item.id) ? prev : [...prev, item.id],
          )
        }
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={applied.length === 0}
          onClick={() => {
            setApplied([])
            setRunId((value) => value + 1)
          }}
          className="min-h-10 sm:min-h-7"
        >
          Reset recommendations
        </Button>
        <p
          aria-live="polite"
          className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          Applied: {applied.length} · {applied.join(", ") || "none"}
        </p>
      </div>
    </div>
  )
}
