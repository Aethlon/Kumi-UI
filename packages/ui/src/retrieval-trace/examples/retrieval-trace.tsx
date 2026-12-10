import * as React from "react"

import { RetrievalTrace } from "@kumi/ui/retrieval-trace"
import type { RetrievalTraceChunk } from "@kumi/ui/retrieval-trace"

const CHUNKS: RetrievalTraceChunk[] = [
  {
    id: "c1",
    text: "Components consume semantic tokens only; primitives stay in the token layer.",
    score: 0.91,
    source: "docs · token-architecture",
    stage: "kept",
    vectorScore: 0.88,
    keywordScore: 0.95,
  },
  {
    id: "c2",
    text: "Menu items highlight with data-highlighted during keyboard traversal.",
    score: 0.74,
    source: "docs · base-ui-notes",
    stage: "reranked",
    vectorScore: 0.7,
    keywordScore: 0.79,
  },
  {
    id: "c3",
    text: "The legacy dashboard shipped in 2019 with a blue glass theme.",
    score: 0.31,
    source: "archive · changelog",
    stage: "dropped",
    vectorScore: 0.4,
    keywordScore: 0.22,
  },
]

export default function RetrievalTraceDemo() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="grid w-full max-w-md gap-3">
      <RetrievalTrace
        query="Which tokens may components reference?"
        chunks={CHUNKS}
        totalMs={412}
        stageSummary="EMBEDDED 24 → RERANKED 8 → KEPT 2 · 412MS"
        onChunkSelect={(chunk) => setLast(chunk.id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST EXPANDED / {last.toUpperCase()}
      </p>
    </div>
  )
}
