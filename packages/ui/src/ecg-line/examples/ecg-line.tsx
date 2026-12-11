import * as React from "react"

import { EcgLine } from "@kumi/ui/ecg-line"
import type { EcgLineTone } from "@kumi/ui/ecg-line"

const TONES: EcgLineTone[] = ["rose", "emerald", "brand", "amber"]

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

export default function EcgLineDemo() {
  const [animated, setAnimated] = React.useState(true)
  const [toneIndex, setToneIndex] = React.useState(0)
  const loop = useLivingLoop(() =>
    setToneIndex((current) => (current + 1) % TONES.length),
  )

  return (
    <div {...loop.loopProps} className="grid w-full min-w-0 max-w-md gap-3">
      <EcgLine animated={animated} tone={TONES[toneIndex]} label="ECG trace, lead II" />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={animated}
          onClick={() => {
            loop.handOver()
            setAnimated((current) => !current)
          }}
          className="min-h-11 rounded-md border border-border/35 bg-card px-3 py-1.5 text-sm text-foreground transition-[color,background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none"
        >
          {animated ? "Hold trace" : "Resume sweep"}
        </button>
        <button
          type="button"
          onClick={() => {
            loop.handOver()
            setToneIndex((current) => (current + 1) % TONES.length)
          }}
          className="min-h-11 rounded-md border border-border/35 bg-card px-3 py-1.5 text-sm text-foreground transition-[color,background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none"
        >
          Next tone
        </button>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {`TONE ${TONES[toneIndex]?.toUpperCase()} · ${animated ? "SWEEPING" : "HELD"}`}
      </p>
    </div>
  )
}
