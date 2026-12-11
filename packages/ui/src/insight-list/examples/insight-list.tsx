import * as React from "react"

import { InsightList, type InsightListItem } from "@kumi/ui/insight-list"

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

const ITEMS: InsightListItem[] = [
  {
    id: "i1",
    title: "Checkout retries rose after deploy",
    description: "Concentrated on one gateway region.",
    confidence: 87,
    time: "08:42",
  },
  {
    id: "i2",
    title: "Trial conversion is accelerating",
    description: "Seven-day starts up 12% week over week.",
    confidence: 74,
    time: "09:15",
  },
  {
    id: "i3",
    title: "Support tags keep shifting to billing",
    description: "Billing leads new tickets for a third day.",
    confidence: 61,
    time: "10:03",
  },
  {
    id: "i4",
    title: "Stale feature flags detected",
    description: "Four flags untouched for 30 days.",
    confidence: 38,
    time: "11:20",
  },
]

export default function InsightListDemo() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>("i2")
  const loop = useLivingLoop(() =>
    setSelectedId((current) => {
      const index = ITEMS.findIndex((item) => item.id === current)
      return ITEMS[(index + 1) % ITEMS.length]?.id
    }),
  )
  const selected = ITEMS.find((item) => item.id === selectedId)

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl gap-3">
      <InsightList
        items={ITEMS}
        selectedId={selectedId}
        onSelect={(item) => setSelectedId(item.id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
        Selected: {selected ? `${selected.id} · ${selected.confidence}%` : "none"}
      </p>
    </div>
  )
}
