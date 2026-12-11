import * as React from "react"

import { MemoryPanel } from "@kumi/ui/memory-panel"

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

const GROUPS = [
  {
    category: "Preferences",
    items: [
      { id: "pref-matte", text: "Prefers matte surfaces; teal only for live state.", time: "2D AGO" },
      { id: "pref-short", text: "Short answers unless the task needs depth.", time: "1D AGO" },
    ],
  },
  {
    category: "Projects",
    items: [
      { id: "proj-atlas", text: "Atlas repo: settings consolidated into one shell.", time: "5H AGO" },
      { id: "proj-deploy", text: "Deploys land on Fridays after the freeze lifts.", time: "3D AGO" },
    ],
  },
  {
    category: "People",
    items: [
      { id: "people-jen", text: "Jen owns the token system and reviews motion.", time: "4D AGO" },
    ],
  },
]

function MemoryPanelDemo() {
  const [remembered, setRemembered] = React.useState(true)
  const [last, setLast] = React.useState("saving")
  const loop = useLivingLoop(() => {
    const next = !remembered
    setRemembered(next)
    setLast(next ? "saving" : "paused")
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <MemoryPanel
        groups={GROUPS}
        remembered={remembered}
        onRememberedChange={(next) => {
          setRemembered(next)
          setLast(next ? "saving" : "paused")
        }}
        onForget={() => setLast("forgotten")}
        onUndo={() => setLast("restored")}
        onEdit={() => setLast("edited")}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Last change / {last}
      </p>
    </div>
  )
}

export default MemoryPanelDemo
