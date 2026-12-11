import * as React from "react"

import { LatencyRange } from "@kumi/ui/latency-range"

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
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const BUCKETS = [
  { hour: "04:00", p50: 210, p95: 540 },
  { hour: "05:00", p50: 230, p95: 620 },
  { hour: "06:00", p50: 260, p95: 710 },
  { hour: "07:00", p50: 340, p95: 1020 },
  { hour: "08:00", p50: 290, p95: 890 },
  { hour: "09:00", p50: 220, p95: 580 },
  { hour: "10:00", p50: 205, p95: 510 },
]

export default function LatencyRangeDemo() {
  const [activeIndex, setActiveIndex] = React.useState(BUCKETS.length - 1)
  const loop = useLivingLoop(() =>
    setActiveIndex((value) => (value + 1) % BUCKETS.length),
  )
  const active = BUCKETS[activeIndex] ?? BUCKETS[BUCKETS.length - 1]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <LatencyRange
        targetP95={850}
        buckets={BUCKETS}
        activeIndex={activeIndex}
        onActiveChange={(index) => setActiveIndex(index)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Active bucket / {active?.hour ?? "—"} · p95 {active?.p95 ?? "—"}ms
      </p>
    </div>
  )
}
