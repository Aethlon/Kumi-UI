import * as React from "react"

import { MessageSkeleton } from "@kumi/ui/message-skeleton"
import { cn } from "@kumi/utils"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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
    engaged,
    paused,
    reduced,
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

const STEPS = [
  { loaded: false, lines: 2 },
  { loaded: false, lines: 3 },
  { loaded: true, lines: 3 },
  { loaded: false, lines: 1 },
] as const

export function MessageSkeletonExample() {
  const [stepIndex, setStepIndex] = React.useState(0)
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % STEPS.length
    setStepIndex(indexRef.current)
  })
  const step = STEPS[stepIndex]

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      {step.loaded ? (
        <div className="rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)] s02-overlay-in">
          <p className="text-sm font-normal text-foreground">The diff is ready for review.</p>
        </div>
      ) : (
        <MessageSkeleton lines={step.lines} />
      )}
      <p
        aria-live="polite"
        className="flex items-center gap-1.5 px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase"
      >
        <span
          aria-hidden
          className={cn(
            "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            step.loaded ? "bg-rx-emerald" : "bg-rx-sky s02-breathe",
          )}
        />
        {step.loaded ? "Loaded" : `Loading message · ${step.lines} lines`}
      </p>
    </div>
  )
}

export default MessageSkeletonExample
