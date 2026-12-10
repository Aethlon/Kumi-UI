import * as React from "react"

import { KnowledgePanel } from "@kumi/ui/knowledge-panel"
import type {
  KnowledgePanelFact,
  KnowledgePanelSource,
} from "@kumi/ui/knowledge-panel"

const SOURCES: KnowledgePanelSource[] = [
  {
    id: "s1",
    title: "Kumi token architecture",
    url: "https://kumi.aethlon.xyz/docs",
    snippet: "Tokens flow primitives, then semantic, then themes — one direction only.",
    accessed: "08:41",
  },
  {
    id: "s2",
    title: "Base UI interaction notes",
    url: "https://base-ui.com",
    snippet: "Menu items highlight with data-highlighted during keyboard traversal.",
    accessed: "08:43",
  },
]

const FACTS: KnowledgePanelFact[] = [
  {
    id: "f1",
    text: "Components consume semantic tokens only — never raw primitives.",
    sourceId: "s1",
    confidence: 94,
  },
  {
    id: "f2",
    text: "Select and menu items style data-highlighted, not data-active.",
    sourceId: "s2",
    confidence: 71,
  },
  {
    id: "f3",
    text: "Motion is eased tweens only; spring physics is forbidden.",
    confidence: 58,
  },
]

export default function KnowledgePanelDemo() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="grid w-full max-w-md gap-3">
      <KnowledgePanel
        sources={SOURCES}
        facts={FACTS}
        onFactSelect={(fact) => setLast(fact.id)}
        onSourceSelect={(source) => setLast(source.id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST SELECTED / {last.toUpperCase()}
      </p>
    </div>
  )
}
