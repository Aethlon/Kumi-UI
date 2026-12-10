import * as React from "react"

import { AgentActions, type AgentActionItem } from "@kumi/ui/agent-actions"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function AgentActionsDemo() {
  const [last, setLast] = React.useState("none")
  const [paused, setPaused] = React.useState(false)
  const loop = useLivingLoop(() => setPaused((current) => !current))

  const actions: AgentActionItem[] = [
    { id: "inspect", label: "Inspect", variant: "primary" },
    { id: "handoff", label: "Handoff" },
    { id: paused ? "resume" : "pause", label: paused ? "Resume" : "Pause", variant: "secondary" },
    { id: "stop", label: "Stop", variant: "destructive", disabled: paused },
  ]

  return (
    <div {...loop} className="flex flex-col gap-3">
      <AgentActions
        actions={actions}
        onAction={(id) => {
          setLast(id)
          if (id === "pause") setPaused(true)
          if (id === "resume") setPaused(false)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()} · {paused ? "PAUSED" : "RUNNING"}
      </p>
    </div>
  )
}
