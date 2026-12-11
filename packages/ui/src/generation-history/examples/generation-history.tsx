import * as React from "react"

import { GenerationHistory } from "@kumi/ui/generation-history"

const ORDER = ["h1", "h2", "h3", "h5"] as const

const LABELS: Record<string, string> = {
  h1: "ORIGAMI FOX ON A SUNLIT DESK — SEED 42107",
  h2: "NEON ALLEY AT DUSK, STEAM RISING — SEED 90210",
  h3: "ORBITAL GARDEN RING, DAWN LIGHT — SEED 137",
  h5: "DESERT TRANSIT STATION MURAL — SEED 555",
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

function GenerationHistoryExample() {
  const [selectedId, setSelectedId] = React.useState<string>("h1")
  const [filterLabel, setFilterLabel] = React.useState("")
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setSelectedId((current) => {
        const index = ORDER.indexOf(current as (typeof ORDER)[number])
        return ORDER[(index + 1) % ORDER.length] ?? "h1"
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="flex w-full max-w-md min-w-0 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <GenerationHistory
        selectedId={selectedId}
        onSelect={(item) => setSelectedId(item.id)}
        onFilterChange={(f) => setFilterLabel(f === "all" ? "" : `Filtering: ${f}`)}
      />
      <div className="flex min-h-5 flex-wrap items-center gap-2">
        {filterLabel ? (
          <span className="font-dotmatrix text-xs text-muted-foreground uppercase">{filterLabel}</span>
        ) : null}
      </div>
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        {LABELS[selectedId] ?? "SELECT A HISTORY ROW — FILTER WITH THE STATUS MENU"}
      </p>
    </div>
  )
}

export { GenerationHistoryExample }
export default GenerationHistoryExample
