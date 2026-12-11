import * as React from "react"

import { InsightPanel, type InsightPanelItem } from "@kumi/ui/insight-panel"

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

const ITEMS: InsightPanelItem[] = [
  {
    id: "i1",
    title: "Checkout retries rose after deploy",
    description: "Retry volume climbed 18% in the hour after release 4.2.1.",
    category: "risk",
    confidence: 87,
    time: "08:42",
    source: "RUN #A013F",
  },
  {
    id: "i2",
    title: "Trial conversion is accelerating",
    description: "Seven-day trial starts are up 12% week over week.",
    category: "growth",
    confidence: 74,
    time: "09:15",
    source: "RUN #A0140",
  },
  {
    id: "i3",
    title: "Support tags keep shifting to billing",
    description: "Billing intents now lead new tickets for the third day.",
    category: "quality",
    confidence: 61,
    time: "10:03",
    source: "RUN #A0144",
  },
  {
    id: "i4",
    title: "Peak load moved one hour earlier",
    description: "The morning peak now lands at 09:00 instead of 10:00.",
    category: "growth",
    confidence: 82,
    time: "10:40",
    source: "RUN #A0151",
  },
  {
    id: "i5",
    title: "Stale feature flags detected",
    description: "Four flags have not been evaluated in 30 days.",
    category: "risk",
    confidence: 45,
    time: "11:20",
    source: "RUN #A0158",
  },
]

const STAGES = [
  { filter: "all", selectedId: "i1" },
  { filter: "growth", selectedId: "i2" },
  { filter: "risk", selectedId: "i5" },
  { filter: "all", selectedId: "i3" },
] as const

export default function InsightPanelDemo() {
  const [stage, setStage] = React.useState(0)
  const [filterOverride, setFilterOverride] = React.useState<string | null>(null)
  const [selectedOverride, setSelectedOverride] = React.useState<string | null>(null)
  const loop = useLivingLoop(() => {
    setFilterOverride(null)
    setSelectedOverride(null)
    setStage((value) => (value + 1) % STAGES.length)
  })
  const current = STAGES[stage] ?? STAGES[0]
  const filter = filterOverride ?? current.filter
  const selectedId = selectedOverride ?? current.selectedId
  const selected = ITEMS.find((item) => item.id === selectedId)

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl gap-3">
      <InsightPanel
        title="Insights"
        subtitle="Generated from the latest run"
        items={ITEMS}
        filter={filter}
        onFilterChange={(next) => setFilterOverride(next)}
        selectedId={selectedId}
        onSelect={(item) => setSelectedOverride(item.id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
        Selected: {selected ? selected.id : "none"} · Filter: {filter}
      </p>
    </div>
  )
}
