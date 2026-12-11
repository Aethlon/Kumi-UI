import * as React from "react"

import { MemoryGraph, type HoveredNode } from "@kumi/ui/memory-graph"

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
  { label: "Matte surfaces", kind: "semantic", source: "settings", time: "2D AGO" },
  { label: "Deploys Fridays", kind: "procedural", source: "chat · #ops", time: "3D AGO" },
  { label: "CI failed on run", kind: "episodic", source: "run #2048", time: "1H AGO" },
  { label: "Repo layout", kind: "semantic", source: "index", time: "5H AGO" },
  { label: "Short answers", kind: "semantic", source: "feedback", time: "1D AGO" },
]

const TOOLS = [
  { label: "File read", memory: "Repo layout", source: "workspace", time: "12M AGO" },
  { label: "Search", memory: "Repo layout", source: "workspace", time: "12M AGO" },
  { label: "Terminal", memory: "CI failed on run", source: "sandbox", time: "1H AGO" },
  { label: "Web fetch", memory: "Matte surfaces", source: "design docs", time: "2D AGO" },
]

const STAGES: Array<HoveredNode | null> = [
  { kind: "memory", label: "Repo layout" },
  { kind: "tool", label: "Terminal" },
  { kind: "memory", label: "Matte surfaces" },
  null,
]

export default function MemoryGraphDemo() {
  const [stage, setStage] = React.useState(0)
  const [override, setOverride] = React.useState<HoveredNode | null | undefined>(undefined)
  const loop = useLivingLoop(() => {
    setOverride(undefined)
    setStage((value) => (value + 1) % STAGES.length)
  })
  const highlighted = override !== undefined ? override : (STAGES[stage] ?? null)

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <MemoryGraph
        agentLabel="Atlas"
        memories={MEMORIES}
        tools={TOOLS}
        highlighted={highlighted}
        onHighlightChange={(node) => setOverride(node)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Highlighted: {highlighted ? `${highlighted.kind} · ${highlighted.label}` : "none"}
      </p>
    </div>
  )
}
