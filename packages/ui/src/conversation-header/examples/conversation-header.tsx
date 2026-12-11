import * as React from "react"

import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { ConversationHeader } from "@kumi/ui/conversation-header"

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
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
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
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const PHASES = [
  { label: "RUNNING", className: "bg-brand/10 font-dotmatrix text-brand" },
  { label: "WAITING", className: "bg-rx-amber/15 font-dotmatrix text-rx-amber" },
  { label: "DONE", className: "bg-rx-emerald/15 font-dotmatrix text-rx-emerald" },
] as const

export default function ConversationHeaderDemo() {
  const [phase, setPhase] = React.useState(0)
  const loop = useLivingLoop(() =>
    setPhase((value) => (value + 1) % PHASES.length),
  )
  const current = PHASES[phase]

  return (
    <div {...loop.loopProps} className="w-full max-w-lg rounded-2xl bg-card shadow-[var(--shadow-card)]">
      <ConversationHeader
        title="Refactor settings page"
        subtitle="Agent · Orchestrator"
        onBack={() => loop.handOver()}
        badge={
          <Badge key={current.label} className={`${current.className} motion-safe:s02-dialog-in`}>
            {current.label}
          </Badge>
        }
        actions={<Button variant="ghost" size="sm">Share</Button>}
      />
    </div>
  )
}
