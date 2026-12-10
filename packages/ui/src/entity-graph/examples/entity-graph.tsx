import { EntityGraph } from "@kumi/ui/entity-graph"
import type { EntityGraphEdge, EntityGraphNode } from "@kumi/ui/entity-graph"

const NODES: EntityGraphNode[] = [
  { id: "atlas", label: "Atlas Agent", type: "product", mentions: 742 },
  { id: "mira", label: "Mira Chen", type: "person", mentions: 156 },
  { id: "kumi", label: "Kumi Studio", type: "organization", mentions: 512 },
  { id: "berlin", label: "Berlin", type: "place", mentions: 388 },
  { id: "launch", label: "Registry launch", type: "event", mentions: 97 },
]

const EDGES: EntityGraphEdge[] = [
  { source: "atlas", target: "kumi", label: "built by" },
  { source: "mira", target: "kumi", label: "works at" },
  { source: "mira", target: "atlas", label: "designs" },
  { source: "atlas", target: "berlin", label: "hosted in" },
  { source: "launch", target: "atlas", label: "ships" },
  { source: "launch", target: "berlin", label: "held in" },
]

export default function EntityGraphDemo() {
  return (
    <div className="w-full max-w-2xl">
      <EntityGraph nodes={NODES} edges={EDGES} defaultSelectedId="atlas" />
    </div>
  )
}
