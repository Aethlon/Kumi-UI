import * as React from "react"

import { CitationCard } from "@kumi/ui/citation-card"

/* Living preview: toggles the citation highlight on a 2.6s loop. Pauses on
   hover/focus, hands over permanently on the first interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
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
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export function CitationCardExample() {
  const [highlighted, setHighlighted] = React.useState(false)
  const loop = useLivingLoop(() => setHighlighted((value) => !value))

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <CitationCard
        index={3}
        title="Vector search: scoring"
        source="Relay telemetry handbook"
        excerpt="Relevance is cosine similarity with a recency decay of 0.02 per hour. The decay is applied after the candidate cutoff, so stale-but-exact matches still surface before ranking."
        url="https://example.com/vector/scoring"
        locator="§4.1"
        year={2026}
        highlighted={highlighted}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.7rem] text-muted-foreground">
        {highlighted ? "FOCUSED" : "NOT FOCUSED"}
      </p>
    </div>
  )
}

export default CitationCardExample
