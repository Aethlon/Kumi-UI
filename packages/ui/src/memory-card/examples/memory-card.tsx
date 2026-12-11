import * as React from "react"

import { MemoryCard, type MemoryType } from "@kumi/ui/memory-card"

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

const STAGES: Array<{
  text: string
  type: MemoryType
  source: string
  updated: string
}> = [
  {
    text: "Operator prefers matte surfaces and teal for live state only.",
    type: "semantic",
    source: "settings · preferences",
    updated: "2D AGO",
  },
  {
    text: "Last run consolidated the settings panels into one shell.",
    type: "episodic",
    source: "run #2048",
    updated: "1H AGO",
  },
  {
    text: "Deploys land on Fridays after the freeze lifts.",
    type: "procedural",
    source: "ops runbook",
    updated: "3D AGO",
  },
]

export default function MemoryCardDemo() {
  const [stage, setStage] = React.useState(0)
  const [last, setLast] = React.useState("none")
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage] ?? STAGES[0]

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <MemoryCard
        key={current.text}
        text={current.text}
        type={current.type}
        source={current.source}
        updated={current.updated}
        onEdit={() => setLast("edit")}
        onForget={() => setLast("forget")}
        className="motion-safe:s02-dialog-in"
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Memory {stage + 1} of {STAGES.length} · last action / {last}
      </p>
    </div>
  )
}
