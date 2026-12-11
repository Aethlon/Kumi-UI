import * as React from "react"

import { EntityCard } from "@kumi/ui/entity-card"
import type { Entity } from "@kumi/ui/entity-card"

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
  {
    id: "E-1042",
    label: "Atlas Agent",
    type: "product",
    mentions: 742,
    confidence: 0.94,
    description: "The research agent whose runs dominate this week's extraction window.",
  },
  {
    id: "E-2210",
    label: "Berlin",
    type: "place",
    mentions: 388,
    confidence: 0.88,
  },
  {
    id: "E-3391",
    label: "Mira Chen",
    type: "person",
    mentions: 156,
    confidence: 0.71,
    description: "Possible author of the matte-surface design thread.",
  },
]

export default function EntityCardDemo() {
  const [index, setIndex] = React.useState(0)
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % ENTITIES.length
    setIndex(indexRef.current)
  })

  const selected = ENTITIES[index]

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      {ENTITIES.map((entity, entityIndex) => (
        <EntityCard
          key={entity.id}
          entity={entity}
          selected={entity.id === selected.id}
          onSelect={() => {
            loop.handOver()
            indexRef.current = entityIndex
            setIndex(entityIndex)
          }}
        />
      ))}
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        SELECTED #{selected.id} · {selected.label.toUpperCase()} · {selected.type.toUpperCase()}
      </p>
    </div>
  )
}
