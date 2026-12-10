import { useEffect, useRef, useState } from "react"

import { Button } from "@kumi/ui/button"
import { StatBand, type StatBandEntry } from "@kumi/ui/stat-band"

const STATS: StatBandEntry[] = [
  {
    id: "Routes healthy",
    label: "Routes healthy",
    value: "99.98",
    suffix: "%",
    delta: "+0.4%",
    trend: "up",
    hint: "vs last week",
  },
  {
    id: "Median latency",
    label: "Median latency",
    value: "42",
    suffix: "MS",
    delta: "-3MS",
    trend: "down",
    hint: "faster is better",
  },
  {
    id: "Active relays",
    label: "Active relays",
    value: "128",
    delta: "0",
    trend: "flat",
  },
]

/* Living preview: calm autoplay of the primary state. Pauses on hover/focus,
   hands over permanently on the first interaction, static under reduced
   motion. */
function useCalmLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const [reduced, setReduced] = useState(() =>
    typeof window === "undefined"
      ? true
      : !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )
  const stepRef = useRef(step)
  stepRef.current = step

  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  useEffect(() => {
    if (paused || held || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, held, reduced, intervalMs])

  return {
    "data-autoplay": held ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: () => setPaused(false),
    onPointerDownCapture: () => setHeld(true),
    onKeyDownCapture: () => setHeld(true),
  } as const
}

export default function StatBandDemo() {
  const [cells, setCells] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(STATS[0].id ?? STATS[0].label)
  const loop = useCalmLoop(() =>
    setSelectedId((current) => {
      const ids = STATS.map((entry) => entry.id ?? entry.label)
      return ids[(ids.indexOf(current ?? "") + 1) % ids.length]
    }),
  )

  return (
    <div {...loop} className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant={cells ? "default" : "outline"}
          aria-pressed={cells}
          onClick={() => setCells((value) => !value)}
        >
          Cell tiles
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          SELECTED / {selectedId ?? "NONE"}
        </span>
      </div>
      <StatBand
        variant={cells ? "cells" : "default"}
        eyebrow="Network"
        title="Relay health"
        meta="UPDATED 08:42"
        selectedId={selectedId}
        onSelect={setSelectedId}
        stats={STATS}
      />
    </div>
  )
}
