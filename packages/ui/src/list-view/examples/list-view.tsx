import * as React from "react"

import { ListView, type ListViewItem } from "@kumi/ui/list-view"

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

const ITEMS: ListViewItem[] = [
  { id: "l1", title: "Nightly ingest", description: "Warehouse sync finished", value: "100%", meta: "#L101", tone: "emerald", status: "Done" },
  { id: "l2", title: "Embedding backfill", description: "Chunk worker pool", value: "62%", meta: "#L118", tone: "sky", status: "Running" },
  { id: "l3", title: "Weekly digest", initials: "JK", value: "09:30", meta: "#L124", tone: "muted" },
  { id: "l4", title: "Quota check", description: "Project ap-south", value: "84%", meta: "#L131", tone: "amber", status: "Watch" },
]

const IDS = ITEMS.map((item) => item.id)

export function ListViewExample() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>("l2")
  const indexRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % IDS.length
    setSelectedId(IDS[indexRef.current])
  })
  const selected = ITEMS.find((item) => item.id === selectedId)
  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <ListView
        items={ITEMS}
        selectedId={selectedId}
        onSelect={(id) => {
          loop.handOver()
          setSelectedId(id)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED {selected ? selected.title.toUpperCase() : "NONE"}
      </p>
    </div>
  )
}

export default ListViewExample
