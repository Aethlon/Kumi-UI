import * as React from "react"

import { EvidencePanel } from "@kumi/ui/evidence-panel"
import type { EvidencePanelItem } from "@kumi/ui/evidence-panel"

const ITEMS: EvidencePanelItem[] = [
  {
    id: "e1",
    title: "Token docs state semantic-only consumption explicitly.",
    detail: "The architecture guide repeats the rule in the component contract and the AGENTS file.",
    confidence: 94,
    stance: "supports",
    source: "docs · token-architecture",
  },
  {
    id: "e2",
    title: "A legacy card still references a raw primitive class.",
    detail: "One archived example predates the token migration and would fail the boundaries check today.",
    confidence: 67,
    stance: "contradicts",
    source: "archive · changelog",
  },
  {
    id: "e3",
    title: "Run #2048 consolidated settings panels into one shell.",
    detail: "Context for why the preferences memory is phrased the way it is.",
    confidence: 58,
    stance: "context",
    source: "run #2048",
  },
]

export default function EvidencePanelDemo() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="grid w-full max-w-lg gap-3">
      <EvidencePanel
        items={ITEMS}
        onSelect={(item) => setLast(item.id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST SELECTED / {last.toUpperCase()}
      </p>
    </div>
  )
}
