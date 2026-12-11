import * as React from "react"

import { SignalCard, type SignalStatus } from "@kumi/ui/signal-card"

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

const SCENARIOS: {
  status: SignalStatus
  value: string
  delta: number
  invertDelta?: boolean
  data: number[]
  label: string
}[] = [
  {
    status: "healthy",
    value: "184",
    delta: -8.2,
    invertDelta: true,
    data: [240, 228, 221, 210, 205, 198, 192, 184],
    label: "ms p95",
  },
  {
    status: "warning",
    value: "312",
    delta: 14.6,
    invertDelta: true,
    data: [190, 205, 198, 230, 244, 268, 291, 312],
    label: "ms p95",
  },
  {
    status: "critical",
    value: "486",
    delta: 38.9,
    invertDelta: true,
    data: [220, 260, 310, 355, 390, 425, 455, 486],
    label: "ms p95",
  },
]

export default function SignalCardDemo() {
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(() => setIndex((value) => (value + 1) % SCENARIOS.length))
  const scenario = SCENARIOS[index]

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <SignalCard
        label="Checkout latency"
        value={scenario.value}
        unit={scenario.label}
        delta={scenario.delta}
        deltaSuffix="%"
        invertDelta={scenario.invertDelta}
        status={scenario.status}
        data={scenario.data}
        time="08:42"
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
        Delta {scenario.delta}% · {scenario.status}
      </p>
    </div>
  )
}
