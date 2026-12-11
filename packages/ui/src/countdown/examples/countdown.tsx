import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  PauseIcon as Pause,
  PlayIcon as Play,
} from "@kumi/icons"

import { Countdown } from "@kumi/ui/countdown"

const buttonClass =
  "inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"

/* Living preview: the countdown ticks down on its own; the autoplay re-arms
   it every 2.6s so the demo keeps ticking in the docs frame. It pauses on
   hover/focus, hands over permanently on the first interaction (Pause or
   Reset), and stays static under prefers-reduced-motion. */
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

const ARM_MS = 1000 * 60 * 2 + 1000 * 35

export default function CountdownDemo() {
  const [target, setTarget] = React.useState(() => Date.now() + ARM_MS)
  const [paused, setPaused] = React.useState(false)
  const loop = useLivingLoop(() => {
    setTarget(Date.now() + ARM_MS)
    setPaused(false)
  })

  return (
    <div {...loop.loopProps} className="flex flex-col items-start gap-4">
      <Countdown target={target} label="Launch window" paused={paused} />
      <div className="flex gap-2">
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => {
            loop.handOver()
            setPaused((p) => !p)
          }}
          className={buttonClass}
        >
          {paused ? (
            <>
              <Play size={14} weight="light" aria-hidden /> Resume
            </>
          ) : (
            <>
              <Pause size={14} weight="light" aria-hidden /> Pause
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => {
            loop.handOver()
            setTarget(Date.now() + ARM_MS)
            setPaused(false)
          }}
          className={buttonClass}
        >
          <ArrowCounterClockwise size={14} weight="light" aria-hidden /> Reset
        </button>
      </div>
    </div>
  )
}
