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

const LOOP_MS = 2600

/* Living demo loop: alternates the expanded citation every 2.6s. Hover/focus
   pauses it, any select or jump hands over for good, and reduced motion never
   starts it. */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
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
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function CitationPanelDemo() {
  const [jumped, setJumped] = React.useState<string | null>(null)
  const [selectedId, setSelectedId] = React.useState<string>(CITATIONS[0]!.id)
  const { handOver, pauseProps } = useLivingLoop(() =>
    setSelectedId((prev) => {
      const current = CITATIONS.findIndex((citation) => citation.id === prev)
      return CITATIONS[(current + 1) % CITATIONS.length]!.id
    }),
  )

  return (
    <div className="grid w-full max-w-md gap-3" {...pauseProps}>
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
        selectedId={selectedId}
        onSelect={(citation) => {
          handOver()
          setSelectedId(citation.id)
        }}
        onJump={(citation) => {
          handOver()
          setJumped(citation.id)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        JUMPED TO / {(jumped ?? "none").toUpperCase()}
      </p>
    </div>
  )
}
