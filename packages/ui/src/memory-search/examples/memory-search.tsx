import * as React from "react"

import { MemorySearch } from "@kumi/ui/memory-search"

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
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const MEMORIES = [
  { id: "1", text: "Operator prefers matte surfaces and teal for live state only.", type: "semantic" as const, source: "PREFERENCES", updated: "2D AGO" },
  { id: "2", text: "RELAY-0420 restarts on Tuesdays at 03:00.", type: "procedural" as const, source: "OPS RUNBOOK", updated: "1W AGO" },
  { id: "3", text: "Jen owns the token system and reviews motion weekly.", type: "episodic" as const, source: "PEOPLE", updated: "4D AGO" },
]

const STAGES = ["matte", "RELAY", ""] as const

export default function MemorySearchDemo() {
  const [stage, setStage] = React.useState(0)
  const [queryOverride, setQueryOverride] = React.useState<string | null>(null)
  const loop = useLivingLoop(() => {
    setQueryOverride(null)
    setStage((value) => (value + 1) % STAGES.length)
  })
  const query = queryOverride ?? (STAGES[stage] ?? "")

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <MemorySearch
        memories={MEMORIES}
        query={query}
        onQueryChange={(next) => setQueryOverride(next)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Query: {query || "all memories"}
      </p>
    </div>
  )
}
