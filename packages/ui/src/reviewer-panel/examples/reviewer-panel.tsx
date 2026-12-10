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

/* Living demo: a calm autoplay of the primary state change. Pauses on
   hover/focus, hands over permanently on first interaction, and renders a
   static representative state under reduced motion. Deterministic; the
   timer is cleaned up on unmount. */
function useLivingLoop(
  count: number,
  options: { initial?: number; intervalMs?: number; pauseOnFocus?: boolean } = {},
) {
  const { initial = 0, intervalMs = 2600, pauseOnFocus = true } = options
  const [frame, setFrame] = React.useState(initial)
  const [held, setHeld] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reducedMotion = React.useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  )
  React.useEffect(() => {
    if (reducedMotion || held || handedOver || count <= 1) return
    const timer = window.setInterval(() => setFrame((value) => value + 1), intervalMs)
    return () => window.clearInterval(timer)
  }, [reducedMotion, held, handedOver, count, intervalMs])
  return {
    frame: reducedMotion ? initial : frame % count,
    live: !reducedMotion && !handedOver,
    held,
    takeOver: () => setHandedOver(true),
    wrapperProps: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      ...(pauseOnFocus
        ? { onFocus: () => setHeld(true), onBlur: () => setHeld(false) }
        : {}),
      onPointerDown: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export function ReviewerPanelExample() {
  const living = useLivingLoop(SEQUENCE.length)
  const [reviews, setReviews] = React.useState(INITIAL)
  const [manual, setManual] = React.useState(false)
  const shown = manual
    ? reviews
    : INITIAL.map((review) =>
        review.id === "r3" ? { ...review, verdict: SEQUENCE[living.frame] } : review,
      )

  const advance = (id: string) => {
    living.takeOver()
    setManual(true)
    setReviews(shown.map((r) => (r.id === id ? { ...r, verdict: nextVerdict(r.verdict) } : r)))
  }

  return (
    <div {...living.wrapperProps} className="flex w-full max-w-xl flex-col gap-2">
      <ReviewerPanel
        title="Reviews"
        subtitle="Advance a review to cycle pending, commented, changes requested, approved"
        reviews={shown}
        onAdvanceReview={advance}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => {
            living.takeOver()
            setManual(true)
            setReviews(INITIAL)
          }}
        >
          Reset reviews
        </Button>
        <p aria-hidden className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          {living.live ? "AUTOPLAY" : "HANDED OVER"}
        </p>
      </div>
    </div>
  )
}

export default ReviewerPanelExample
