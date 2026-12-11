import * as React from "react"

import { SemanticSearchBar } from "@kumi/ui/semantic-search-bar"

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

const STAGES = [
  { query: "invoice approvals", filters: ["Docs"], results: 56 },
  { query: "refund policy differences", filters: ["Docs", "PDFs"], results: 24 },
  { query: "", filters: ["Tickets"], results: 118 },
  { query: "onboarding checklist", filters: ["Docs", "Web"], results: 42 },
] as const

export default function SemanticSearchBarDemo() {
  const stageRef = React.useRef(0)
  const [query, setQuery] = React.useState<string>(STAGES[0].query)
  const [activeFilters, setActiveFilters] = React.useState<string[]>([...STAGES[0].filters])
  const [resultCount, setResultCount] = React.useState<number | undefined>(STAGES[0].results)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    const item = STAGES[stageRef.current]
    setQuery(item.query)
    setActiveFilters([...item.filters])
    setResultCount(item.results)
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-md">
      <SemanticSearchBar
        filters={["Docs", "PDFs", "Tickets", "Web"]}
        value={query}
        onValueChange={(value) => {
          loop.handOver()
          setQuery(value)
        }}
        activeFilters={activeFilters}
        onFiltersChange={(filters) => {
          loop.handOver()
          setActiveFilters(filters)
        }}
        resultCount={resultCount}
        onSearch={(nextQuery, filters) => {
          loop.handOver()
          setResultCount(nextQuery.toLowerCase().includes("invoice") ? 56 : 96 + filters.length * 12)
        }}
      />
    </div>
  )
}
