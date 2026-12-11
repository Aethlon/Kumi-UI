import * as React from "react"

import { ReviewThreads, type ReviewThread } from "@kumi/ui/review-threads"

const BASE: Omit<ReviewThread, "resolved">[] = [
  {
    id: "t1",
    authorName: "Priya Nair",
    file: "src/cart.ts",
    line: 142,
    body: "This retry has no timeout; a hung request would block checkout indefinitely.",
    repliesCount: 3,
  },
  {
    id: "t2",
    authorName: "Sam Ortiz",
    file: "src/api/client.ts",
    line: 58,
    body: "Nice — extracting the header builder keeps this much clearer.",
    repliesCount: 1,
  },
  {
    id: "t3",
    authorName: "Mina Park",
    body: "Should this default live in config instead of a constant?",
    repliesCount: 0,
  },
]

const PATTERNS: boolean[][] = [
  [false, true, false],
  [true, true, false],
  [true, true, true],
  [false, false, false],
]

export function ReviewThreadsExample() {
  const [step, setStep] = React.useState(0)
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
      setStep((current) => (current + 1) % PATTERNS.length)
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  const resolved = PATTERNS[step]
  const threads = BASE.map((thread, index) => ({ ...thread, resolved: resolved[index] }))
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
      <ReviewThreads key={step} threads={threads} />
      <ReviewThreads title="Empty review" threads={[]} />
    </div>
  )
}

export default ReviewThreadsExample
