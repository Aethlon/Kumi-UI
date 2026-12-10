import * as React from "react"

import { DelegationPanel } from "@kumi/ui/delegation-panel"

const TASKS = [
  { id: "d1", title: "Migrate checkout files", assignee: "scout", status: "running" as const, progress: 60 },
  { id: "d2", title: "Audit retry token limits", assignee: "relay", status: "queued" as const },
  { id: "d3", title: "Rotate API keys", assignee: "scout", status: "done" as const },
  { id: "d4", title: "Backfill search index", assignee: "relay", status: "blocked" as const },
]

export default function DelegationPanelDemo() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>(undefined)
  const [handoff, setHandoff] = React.useState(false)
  const [paused, setPaused] = React.useState(false)

  React.useEffect(() => {
    if (handoff || paused) return
    if (typeof window === "undefined" || !window.matchMedia) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      setSelectedId((value) => {
        const index = TASKS.findIndex((task) => task.id === value)
        return TASKS[(index + 1) % TASKS.length]?.id
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [handoff, paused])

  return (
    <div
      className="flex w-full max-w-lg flex-col gap-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <DelegationPanel
        title="Delegated work"
        from="Atlas"
        onSelectTask={(id) => {
          setHandoff(true)
          setSelectedId(id)
        }}
        tasks={TASKS}
      />
      <p className="px-1 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        {selectedId ? `selected: ${selectedId}` : "no selection"}
      </p>
    </div>
  )
}
