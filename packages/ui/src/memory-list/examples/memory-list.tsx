import * as React from "react"

import { MemoryList } from "@kumi/ui/memory-list"
import type { MemoryListItem } from "@kumi/ui/memory-list"

/* Living example: autoplay the primary state change, pause on hover/focus,
   hand over permanently on interaction, and stay static under reduced motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (engaged || paused || typeof window === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, intervalMs])

  return {
    engaged,
    engage: () => setEngaged(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
    },
  }
}

const ITEMS: MemoryListItem[] = [
  {
    id: "a",
    text: "Operator prefers matte obsidian surfaces, teal only for live state.",
    kind: "semantic",
    importance: 92,
    source: "settings · preferences",
    updated: "2D AGO",
    timestamp: 300,
  },
  {
    id: "b",
    text: "The release branch consolidated settings into one shell.",
    kind: "episodic",
    importance: 64,
    source: "run #2048",
    updated: "1H AGO",
    timestamp: 900,
  },
  {
    id: "c",
    text: "Old onboarding copy mentioned a legacy dashboard.",
    kind: "episodic",
    importance: 18,
    source: "run #1977",
    updated: "30D AGO",
    timestamp: 50,
  },
]

export default function MemoryListDemo() {
  const [tick, setTick] = React.useState(0)
  const [selected, setSelected] = React.useState<string | null>(null)
  const [last, setLast] = React.useState("none")
  const loop = useLivingLoop(() => setTick((value) => value + 1))
  const autoId = tick % 2 === 0 ? "a" : "b"
  const activeId = selected ?? autoId

  return (
    <div className="grid w-full max-w-md gap-3" {...loop.pauseProps}>
      <MemoryList
        items={ITEMS}
        selectedId={activeId}
        onSelect={(item) => {
          loop.engage()
          setSelected(activeId === item.id ? null : item.id)
          setLast(item.id)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST EXPANDED / {last.toUpperCase()}
      </p>
    </div>
  )
}
