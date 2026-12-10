import { EntityList } from "@kumi/ui/entity-list"
import type { Entity } from "@kumi/ui/entity-list"

const ENTITIES: Entity[] = [
  { id: "E-1042", label: "Atlas Agent", type: "product", mentions: 742, confidence: 0.94 },
  { id: "E-2210", label: "Berlin", type: "place", mentions: 388, confidence: 0.88 },
  { id: "E-3391", label: "Mira Chen", type: "person", mentions: 156, confidence: 0.71 },
  { id: "E-4417", label: "Kumi Studio", type: "organization", mentions: 512, confidence: 0.9 },
  { id: "E-5102", label: "Registry launch", type: "event", mentions: 97, confidence: 0.62 },
]

export default function EntityListDemo() {
  return (
    <div className="w-full max-w-md">
      <EntityList entities={ENTITIES} defaultSelectedId="E-1042" />
    </div>
  )
}
