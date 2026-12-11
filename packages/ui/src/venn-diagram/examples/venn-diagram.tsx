import * as React from "react"

import { VennDiagram } from "@kumi/ui/venn-diagram"

const TEAMS = [
  { label: "Search", value: 100 },
  { label: "Draft", value: 80 },
  { label: "Review", value: 60 },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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

export default function VennDiagramDemo() {
  const [highlighted, setHighlighted] = React.useState<number | null>(0)
  const loop = useLivingLoop(() => {
    setHighlighted((current) => (current === null ? 0 : (current + 1) % TEAMS.length))
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-md">
      <VennDiagram
        sets={TEAMS}
        title="Tool overlap"
        overlap={30}
        allOverlap={10}
        highlightedIndex={highlighted}
        onHighlightedChange={setHighlighted}
      />
    </div>
  )
}
