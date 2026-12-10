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

/* Living demo: a calm autoplay of the primary state change. Pauses on
   hover/focus, hands over permanently on first interaction, and renders a
   static representative state under reduced motion. Deterministic; the
   timer is cleaned up on unmount. */
function useLivingLoop(
  count: number,
  options: { initial?: number; intervalMs?: number; pauseOnFocus?: boolean } = {},
) {
  const { initial = 0, intervalMs = 2600, pauseOnFocus = true } = options
  const [frame, setFrame] = React.useState(initial)
  const [held, setHeld] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reducedMotion = React.useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  )
  React.useEffect(() => {
    if (reducedMotion || held || handedOver || count <= 1) return
    const timer = window.setInterval(() => setFrame((value) => value + 1), intervalMs)
    return () => window.clearInterval(timer)
  }, [reducedMotion, held, handedOver, count, intervalMs])
  return {
    frame: reducedMotion ? initial : frame % count,
    live: !reducedMotion && !handedOver,
    held,
    takeOver: () => setHandedOver(true),
    wrapperProps: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      ...(pauseOnFocus
        ? { onFocus: () => setHeld(true), onBlur: () => setHeld(false) }
        : {}),
      onPointerDown: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export default function RetrievalTraceDemo() {
  const living = useLivingLoop(CHUNKS.length)
  const [picked, setPicked] = React.useState<string | null>(null)
  const [last, setLast] = React.useState("none")
  const selectedId =
    picked === "collapsed" ? "__collapsed__" : picked ?? CHUNKS[living.frame]?.id

  return (
    <div {...living.wrapperProps} className="grid w-full max-w-md gap-3">
      <RetrievalTrace
        query="Which tokens may components reference?"
        chunks={CHUNKS}
        totalMs={412}
        stageSummary="EMBEDDED 24 → RERANKED 8 → KEPT 2 · 412MS"
        selectedId={selectedId}
        onChunkSelect={(chunk) => {
          living.takeOver()
          setLast(chunk.id)
          setPicked((current) => (current === chunk.id ? "collapsed" : chunk.id))
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST EXPANDED / {last.toUpperCase()}
      </p>
    </div>
  )
}
