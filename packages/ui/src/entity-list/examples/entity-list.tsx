import * as React from "react"

import { EntityList } from "@kumi/ui/entity-list"
import type { Entity, EntityFilter } from "@kumi/ui/entity-list"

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

const ENTITIES: Entity[] = [
  { id: "E-1042", label: "Atlas Agent", type: "product", mentions: 742, confidence: 0.94 },
  { id: "E-2210", label: "Berlin", type: "place", mentions: 388, confidence: 0.88 },
  { id: "E-3391", label: "Mira Chen", type: "person", mentions: 156, confidence: 0.71 },
  { id: "E-4417", label: "Kumi Studio", type: "organization", mentions: 512, confidence: 0.9 },
  { id: "E-5102", label: "Registry launch", type: "event", mentions: 97, confidence: 0.62 },
]

const STAGES: { filter: EntityFilter; selectedId: string | null }[] = [
  { filter: "all", selectedId: "E-1042" },
  { filter: "place", selectedId: "E-2210" },
  { filter: "all", selectedId: "E-4417" },
  { filter: "person", selectedId: "E-3391" },
]

export default function EntityListDemo() {
  const indexRef = React.useRef(0)
  const [filter, setFilter] = React.useState<EntityFilter>("all")
  const [selectedId, setSelectedId] = React.useState<string | null>("E-1042")
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % STAGES.length
    setFilter(STAGES[indexRef.current].filter)
    setSelectedId(STAGES[indexRef.current].selectedId)
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-md">
      <EntityList
        entities={ENTITIES}
        filter={filter}
        selectedId={selectedId}
        onFilterChange={(next) => {
          loop.handOver()
          setFilter(next)
        }}
        onSelect={(entity) => {
          loop.handOver()
          setSelectedId(entity.id)
        }}
      />
    </div>
  )
}
