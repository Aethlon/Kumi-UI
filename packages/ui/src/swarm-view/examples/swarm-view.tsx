import * as React from "react"

import { SwarmView, type SwarmViewFilter } from "@kumi/ui/swarm-view"

const FILTERS: SwarmViewFilter[] = ["all", "active", "waiting", "done"]

export default function SwarmViewDemo() {
  const [selected, setSelected] = React.useState("Researcher")
  const [filter, setFilter] = React.useState<SwarmViewFilter>("all")
  const [auto, setAuto] = React.useState(true)
  const paused = React.useRef(false)

  React.useEffect(() => {
    if (!auto) return
    if (typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      if (paused.current) return
      setFilter((current) => {
        const index = FILTERS.indexOf(current)
        return FILTERS[(index + 1) % FILTERS.length] ?? "all"
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [auto])

  return (
    <div
      className="flex w-full max-w-md flex-col gap-3"
      onMouseEnter={() => {
        paused.current = true
      }}
      onMouseLeave={() => {
        paused.current = false
      }}
      onFocusCapture={() => {
        paused.current = true
      }}
      onBlurCapture={() => {
        paused.current = false
      }}
      onPointerDown={() => setAuto(false)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") setAuto(false)
      }}
    >
      <SwarmView
        title="Launch swarm"
        selectedName={selected}
        filter={filter}
        onFilterChange={setFilter}
        onSelect={(member) => setSelected(member.name)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        <span>SELECTED / {selected.toUpperCase()}</span>
        <span> · {auto ? "AUTO" : "MANUAL"}</span>
      </p>
    </div>
  )
}
