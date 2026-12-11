import * as React from "react"
import { PauseIcon as Pause, PlayIcon as Play } from "@kumi/icons"

import { ClockDisplay } from "@kumi/ui/clock-display"

const FIXED = new Date(2026, 0, 15, 8, 42, 30)

/* Living preview: the clock ticks live on its own. The autoplay stepper
   advances the freeze target by one deterministic second every 2.6s; it
   pauses on hover/focus, hands over permanently on the first interaction,
   and never runs under prefers-reduced-motion (the clock then still ticks
   as data, but the freeze target stays put). */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function ClockDisplayDemo() {
  const [frozen, setFrozen] = React.useState(false)
  const [offsetSeconds, setOffsetSeconds] = React.useState(0)
  const loop = useLivingLoop(() => setOffsetSeconds((current) => current + 1))
  const freezeMoment = new Date(FIXED.getTime() + offsetSeconds * 1000)

  return (
    <div {...loop.loopProps} className="flex flex-col items-start gap-4">
      <ClockDisplay label="Ops wall clock" now={frozen ? freezeMoment : undefined} />
      <button
        type="button"
        aria-pressed={frozen}
        onClick={() => {
          loop.handOver()
          setFrozen((f) => !f)
        }}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
      >
        {frozen ? (
          <>
            <Play size={14} weight="light" aria-hidden /> Resume live clock
          </>
        ) : (
          <>
            <Pause size={14} weight="light" aria-hidden /> Freeze at 08:42
          </>
        )}
      </button>
    </div>
  )
}
