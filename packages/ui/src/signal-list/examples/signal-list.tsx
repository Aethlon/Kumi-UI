import * as React from "react"

import { SignalList, type SignalListItem } from "@kumi/ui/signal-list"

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

const ITEMS: SignalListItem[] = [
  {
    id: "s1",
    label: "Checkout latency",
    value: "184",
    unit: "ms p95",
    delta: -8.2,
    invertDelta: true,
    status: "healthy",
    data: [240, 228, 221, 210, 205, 198, 192, 184],
  },
  {
    id: "s2",
    label: "Error rate",
    value: "0.42",
    unit: "% requests",
    delta: 3.1,
    invertDelta: true,
    status: "warning",
    data: [0.3, 0.34, 0.31, 0.38, 0.36, 0.4, 0.39, 0.42],
  },
  {
    id: "s3",
    label: "Active trials",
    value: "1,284",
    unit: "accounts",
    delta: 12.4,
    status: "healthy",
    data: [900, 960, 1010, 1080, 1140, 1190, 1240, 1284],
  },
  {
    id: "s4",
    label: "Queue depth",
    value: "412",
    unit: "jobs",
    delta: 38.9,
    invertDelta: true,
    status: "critical",
    data: [180, 220, 260, 300, 340, 365, 390, 412],
  },
]

export default function SignalListDemo() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>("s1")
  const loop = useLivingLoop(() =>
    setSelectedId((current) => {
      const index = ITEMS.findIndex((item) => item.id === current)
      return ITEMS[(index + 1) % ITEMS.length].id
    }),
  )
  const selected = ITEMS.find((item) => item.id === selectedId)

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl gap-3">
      <SignalList
        items={ITEMS}
        selectedId={selectedId}
        onSelect={(item) => {
          loop.handOver()
          setSelectedId(item.id)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
        Selected: {selected ? `${selected.id} · ${selected.status}` : "none"}
      </p>
    </div>
  )
}
