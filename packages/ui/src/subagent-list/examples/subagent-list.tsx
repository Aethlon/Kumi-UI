import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SubagentList, type SubagentListItem } from "@kumi/ui/subagent-list"

const ITEMS: SubagentListItem[] = [
  { id: "builder", name: "Builder", task: "Rewrite the settings panels", status: "running", progress: 62, runId: "A101" },
  { id: "reviewer", name: "Reviewer", task: "Verify keyboard traversal", status: "waiting", runId: "A102" },
  { id: "scribe", name: "Scribe", task: "Document the new controls", status: "done", progress: 100, runId: "A099" },
]

export default function SubagentListExample() {
  const [selectedId, setSelectedId] = React.useState("builder")
  const [showEmpty, setShowEmpty] = React.useState(false)
  const [auto, setAuto] = React.useState(true)
  const paused = React.useRef(false)
  const selected = ITEMS.find((item) => item.id === selectedId)

  React.useEffect(() => {
    if (!auto) return
    if (typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      if (paused.current) return
      setSelectedId((current) => {
        const index = ITEMS.findIndex((item) => item.id === current)
        return ITEMS[(index + 1) % ITEMS.length]?.id ?? current
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [auto])

  return (
    <div
      className="flex w-full flex-col gap-3"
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
      <SubagentList items={showEmpty ? [] : ITEMS} selectedId={selectedId} onSelect={(item) => setSelectedId(item.id)} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="secondary" size="sm" onClick={() => setShowEmpty((value) => !value)}>
          {showEmpty ? "Show subagents" : "Show empty state"}
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          SELECTED / {selected ? selected.name.toUpperCase() : "NONE"} · {auto ? "AUTO" : "MANUAL"}
        </p>
      </div>
    </div>
  )
}
