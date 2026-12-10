import { KnowledgeGraph } from "@kumi/ui/knowledge-graph"
import type { KnowledgeEdge, KnowledgeNode } from "@kumi/ui/knowledge-graph"

const NODES: KnowledgeNode[] = [
  { id: "atlas", label: "Atlas Agent", kind: "product" },
  { id: "mira", label: "Mira Chen", kind: "person" },
  { id: "kumi", label: "Kumi Studio", kind: "org" },
  { id: "berlin", label: "Berlin", kind: "place" },
  { id: "matte", label: "Matte surfaces", kind: "concept" },
]

const EDGES: KnowledgeEdge[] = [
  { source: "atlas", target: "kumi", label: "built by" },
  { source: "mira", target: "kumi", label: "works at" },
  { source: "mira", target: "atlas", label: "designs" },
  { source: "atlas", target: "berlin", label: "hosted in" },
  { source: "matte", target: "atlas", label: "defines" },
]

export default function KnowledgeGraphDemo() {
  return (
    <div className="w-full max-w-xl">
      <KnowledgeGraph nodes={NODES} edges={EDGES} defaultSelectedId="atlas" />
    </div>
  )
}
