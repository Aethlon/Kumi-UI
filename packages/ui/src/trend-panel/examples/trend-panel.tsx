import * as React from "react"

import { TrendPanel, type TrendPanelItem } from "@kumi/ui/trend-panel"

const TRENDS: TrendPanelItem[] = [
  {
    id: "t1",
    label: "Active trials",
    value: "1,284",
    unit: "accounts",
    direction: "up",
    deltaPercent: 12.4,
    data: [900, 960, 1010, 1080, 1140, 1190, 1240, 1284],
  },
  {
    id: "t2",
    label: "Checkout latency",
    value: "184",
    unit: "ms p95",
    direction: "down",
    deltaPercent: -8.2,
    invert: true,
    data: [240, 228, 221, 210, 205, 198, 192, 184],
  },
  {
    id: "t3",
    label: "Error rate",
    value: "0.42",
    unit: "% requests",
    direction: "up",
    deltaPercent: 3.1,
    invert: true,
    data: [0.3, 0.34, 0.31, 0.38, 0.36, 0.4, 0.39, 0.42],
  },
  {
    id: "t4",
    label: "Churn",
    value: "2.1",
    unit: "% monthly",
    direction: "down",
    deltaPercent: -4.2,
    invert: true,
    data: [3.1, 2.9, 2.8, 2.6, 2.5, 2.3, 2.2, 2.1],
  },
  {
    id: "t5",
    label: "Weekly actives",
    value: "517",
    unit: "seats",
    direction: "flat",
    deltaPercent: 0.3,
    data: [510, 518, 512, 520, 515, 519, 514, 517],
  },
]

const LOOP_MS = 2600

/* Living demo loop: moves the row selection one step every 2.6s.
   Hover/focus pauses it, any user interaction hands over for good, and
   reduced motion never starts it (the first row stays selected). */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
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
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDownCapture: () => setEngaged(true),
    },
  }
}

export default function TrendPanelDemo() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>("t1")
  const { handOver, pauseProps } = useLivingLoop(() => {
    setSelectedId((current) => {
      const index = TRENDS.findIndex((item) => item.id === current)
      return TRENDS[(index + 1) % TRENDS.length].id
    })
  })
  const selected = TRENDS.find((item) => item.id === selectedId)

  return (
    <div className="grid w-full max-w-xl gap-3" {...pauseProps}>
      <TrendPanel
        title="Trends"
        subtitle="Movement vs last week"
        trends={TRENDS}
        selectedId={selectedId}
        onSelect={(item) => {
          handOver()
          setSelectedId(item.id)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase tabular-nums">
        Selected: {selected ? `${selected.id} · ${selected.deltaPercent}%` : "none"}
      </p>
    </div>
  )
}
