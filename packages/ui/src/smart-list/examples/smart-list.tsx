import * as React from "react"

import { SmartList, type SmartListItem } from "@kumi/ui/smart-list"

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

const ITEMS: SmartListItem[] = [
  {
    id: "relay-0420",
    title: "RELAY-0420 retry storm",
    description: "Checkout clients retrying in lockstep after the config push",
    score: 0.54,
    meta: "2m",
    tag: "Risky",
  },
  {
    id: "cache-0117",
    title: "CACHE-0117 eviction spike",
    description: "Hot keys evicted during the traffic ramp",
    score: 0.92,
    meta: "6m",
  },
  {
    id: "search-0091",
    title: "SEARCH-0091 slow shards",
    description: "Two shards behind on segment merges",
    score: 0.71,
    meta: "11m",
    tag: "Watch",
  },
  {
    id: "billing-0004",
    title: "BILLING-0004 webhook lag",
    description: "Provider callbacks delayed by backpressure",
    score: 0.38,
    meta: "18m",
  },
]

const ORDER = ["cache-0117", "search-0091", "relay-0420", "billing-0004"] as const

export default function SmartListDemo() {
  const [stage, setStage] = React.useState(0)
  const [selected, setSelected] = React.useState<string | undefined>(undefined)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % ORDER.length))
  const selectedId = selected ?? ORDER[stage]
  const selectedItem = ITEMS.find((item) => item.id === selectedId)

  return (
    <div {...loop.loopProps} className="flex w-full max-w-lg flex-col gap-2">
      <SmartList
        title="Attention ranked"
        meta="Insight / live"
        items={ITEMS}
        selectedId={selectedId}
        onSelect={(item) => {
          loop.handOver()
          setSelected(item.id)
        }}
      />
      <p className="px-1 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        {selectedItem ? `Selected: ${selectedItem.title}` : "Ranked by the insight engine"}
      </p>
    </div>
  )
}
