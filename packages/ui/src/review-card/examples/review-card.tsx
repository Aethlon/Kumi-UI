import * as React from "react"

import { ReviewCard, type ReviewVerdict } from "@kumi/ui/review-card"

const OPTIONS: { value: ReviewVerdict; label: string }[] = [
  { value: "approved", label: "Approve" },
  { value: "changes-requested", label: "Request changes" },
  { value: "commented", label: "Comment" },
  { value: "pending", label: "Pending" },
]

export function ReviewCardExample() {
  const [verdict, setVerdict] = React.useState<ReviewVerdict>("changes-requested")
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    const id = window.setInterval(() => {
      setVerdict((current) => {
        const index = OPTIONS.findIndex((option) => option.value === current)
        return OPTIONS[(index + 1) % OPTIONS.length].value
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  return (
    <div
      className="grid w-full max-w-md gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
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
            className="inline-flex min-h-11 items-center rounded-lg border border-border/35 bg-card px-2.5 text-xs font-normal text-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 aria-pressed:bg-accent"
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
