import * as React from "react"

import { CitationPanel } from "@kumi/ui/citation-panel"
import type { CitationPanelCitation } from "@kumi/ui/citation-panel"
import { cn } from "@kumi/utils"

const CITATIONS: CitationPanelCitation[] = [
  {
    id: "c1",
    index: 1,
    title: "Kumi token architecture",
    url: "https://kumi.aethlon.xyz/docs",
    claim: "Components consume semantic tokens only, never raw primitives.",
    snippet: "Tokens flow primitives, then semantic, then themes — one direction only.",
    accessed: "08:41",
  },
  {
    id: "c2",
    index: 2,
    title: "Base UI interaction notes",
    url: "https://base-ui.com",
    claim: "Menu items highlight with data-highlighted, not data-active.",
    snippet: "Keyboard traversal emits data-highlighted on the active item.",
    accessed: "08:43",
  },
]

export default function CitationPanelDemo() {
  const [jumped, setJumped] = React.useState<string | null>(null)

  return (
    <div className="grid w-full max-w-md gap-3">
      <div className="grid gap-2 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)]">
        <p
          className={cn(
            "rounded-lg px-2 py-1.5 text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
            jumped === "c1" ? "bg-brand/10 text-foreground" : "text-muted-foreground",
          )}
        >
          Components consume semantic tokens only. [1]
        </p>
        <p
          className={cn(
            "rounded-lg px-2 py-1.5 text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
            jumped === "c2" ? "bg-brand/10 text-foreground" : "text-muted-foreground",
          )}
        >
          Menu items highlight with data-highlighted. [2]
        </p>
      </div>
      <CitationPanel
        citations={CITATIONS}
        onJump={(citation) => setJumped(citation.id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        JUMPED TO / {(jumped ?? "none").toUpperCase()}
      </p>
    </div>
  )
}
