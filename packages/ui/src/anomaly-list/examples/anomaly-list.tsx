import * as React from "react"

import { AnomalyList, type AnomalyListItem } from "@kumi/ui/anomaly-list"

/* Living preview: steps the selection through the rows on a 2.6s loop.
   Pauses on hover/focus, hands over permanently on the first interaction,
   and stays static under prefers-reduced-motion. */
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

const ITEMS: AnomalyListItem[] = [
  {
    id: "a1",
    title: "Checkout latency above baseline",
    metric: "ms p95",
    observed: "486 ms",
    expected: "352 ms",
    deviationPercent: 38.2,
    tone: "warning",
    time: "08:42",
  },
  {
    id: "a2",
    title: "Error rate spiked on payments",
    metric: "% requests",
    observed: "4.9%",
    expected: "0.8%",
    deviationPercent: 512.5,
    tone: "critical",
    time: "08:57",
  },
  {
    id: "a3",
    title: "Trial starts below forecast",
    metric: "accounts",
    observed: "1,104",
    expected: "1,260",
    deviationPercent: -12.4,
    tone: "info",
    time: "09:15",
  },
]

export default function AnomalyListDemo() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>("a1")
  const loop = useLivingLoop(() =>
    setSelectedId((current) => {
      const index = ITEMS.findIndex((item) => item.id === current)
      return ITEMS[(index + 1) % ITEMS.length].id
    }),
  )
  const selected = ITEMS.find((item) => item.id === selectedId)

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl gap-3">
      <AnomalyList
        items={ITEMS}
        selectedId={selectedId}
        onSelect={(item) => {
          loop.handOver()
          setSelectedId(item.id)
        }}
      />
      <p className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
        Selected: {selected ? `${selected.id} · ${selected.tone}` : "none"}
      </p>
    </div>
  )
}
