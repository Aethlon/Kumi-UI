import { useState } from "react"

import { ReviewCard, type ReviewVerdict } from "@kumi/ui/review-card"

const OPTIONS: { value: ReviewVerdict; label: string }[] = [
  { value: "approved", label: "Approve" },
  { value: "changes-requested", label: "Request changes" },
  { value: "commented", label: "Comment" },
  { value: "pending", label: "Pending" },
]

export function ReviewCardExample() {
  const [verdict, setVerdict] = useState<ReviewVerdict>("changes-requested")
  return (
    <div className="grid w-full max-w-md gap-4">
      <ReviewCard
        reviewerName="Priya Nair"
        verdict={verdict}
        commentsCount={7}
        timeLabel="3h ago"
        summary="Logic looks sound; the retry path needs a timeout guard before this can land."
      />
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Review verdict">
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={verdict === option.value}
            onClick={() => setVerdict(option.value)}
            className="inline-flex h-8 items-center rounded-lg border border-border/35 bg-card px-2.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none aria-pressed:bg-accent"
          >
            {option.label}
          </button>
        ))}
      </div>
      <ReviewCard reviewerName="Sam Ortiz" verdict="approved" commentsCount={1} timeLabel="1d ago" />
    </div>
  )
}

export default ReviewCardExample
