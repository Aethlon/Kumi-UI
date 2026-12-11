import * as React from "react"

import { MentionBadge } from "@kumi/ui/mention-badge"

const COUNTS = [2, 3, 5, 1] as const

export default function MentionBadgeExample() {
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [step, setStep] = React.useState(0)
  const count = COUNTS[step % COUNTS.length]

  // Calm autoplay: the mention count ticks 2 → 3 → 5 → 1 (singular label)
  // every 2.6s, restaging the pill on each change. Pauses on hover/focus,
  // hands over on the first pointer press anywhere in the demo, and never
  // runs under prefers-reduced-motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => setStep((value) => value + 1), 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, step])

  return (
    <div
      className="flex flex-col items-start gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
    >
      <div className="flex items-center gap-2">
        <span className="text-sm font-normal text-foreground">Launch room</span>
        <MentionBadge count={count} />
        <MentionBadge tone="brand">Mentioned</MentionBadge>
      </div>
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">mentions: {String(count).padStart(2, "0")}</span>
    </div>
  )
}
