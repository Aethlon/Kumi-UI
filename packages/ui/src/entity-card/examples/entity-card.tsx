import * as React from "react"

import { EntityCard } from "@kumi/ui/entity-card"
import type { Entity } from "@kumi/ui/entity-card"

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
  const [selectedId, setSelectedId] = React.useState<string | null>(ENTITIES[0].id)
  const selected = ENTITIES.find((entity) => entity.id === selectedId) ?? ENTITIES[0]

  return (
    <div className="grid w-full max-w-md gap-3">
      {ENTITIES.map((entity) => (
        <EntityCard
          key={entity.id}
          entity={entity}
          selected={entity.id === selectedId}
          onSelect={(next) => setSelectedId(next.id)}
        />
      ))}
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        SELECTED #{selected.id} · {selected.label.toUpperCase()} · {selected.type.toUpperCase()}
      </p>
    </div>
  )
}
