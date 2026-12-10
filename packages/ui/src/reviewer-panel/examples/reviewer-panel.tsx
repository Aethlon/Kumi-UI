import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ReviewerPanel, type ReviewerReview } from "@kumi/ui/reviewer-panel"

const INITIAL: ReviewerReview[] = [
  { id: "r1", title: "Patch currency rounding", author: "Builder", verdict: "approve", summary: "Matches the handbook spec" },
  { id: "r2", title: "Reformat totals output", author: "Scribe", verdict: "comment", summary: "Column alignment looks off" },
  { id: "r3", title: "Drop legacy invoice path", author: "Scout", verdict: "pending", summary: "Awaiting first pass" },
  { id: "r4", title: "Bump dependency pins", author: "Builder", verdict: "request-changes", summary: "Two pins moved without notes" },
]

const SEQUENCE: ReviewerReview["verdict"][] = ["pending", "comment", "request-changes", "approve"]

function nextVerdict(verdict: ReviewerReview["verdict"]): ReviewerReview["verdict"] {
  const index = SEQUENCE.indexOf(verdict)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "pending"
}

export function ReviewerPanelExample() {
  const [reviews, setReviews] = React.useState(INITIAL)

  const advance = (id: string) =>
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, verdict: nextVerdict(r.verdict) } : r)),
    )

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <ReviewerPanel
        title="Reviews"
        subtitle="Advance a review to cycle pending, commented, changes requested, approved"
        reviews={reviews}
        onAdvanceReview={advance}
      />
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setReviews(INITIAL)}>
          Reset reviews
        </Button>
      </div>
    </div>
  )
}
