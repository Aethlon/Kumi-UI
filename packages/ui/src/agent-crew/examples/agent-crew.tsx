import * as React from "react"

import { AgentCrew } from "@kumi/ui/agent-crew"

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

export default function AgentCrewDemo() {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const cards = rootRef.current?.querySelectorAll<HTMLButtonElement>("button[aria-pressed]") ?? []
    if (cards.length === 0) return
    stepRef.current = (stepRef.current + 1) % cards.length
    cards[stepRef.current].click()
  })

  return (
    <div ref={rootRef} {...loop}>
      <AgentCrew
        lead={{
          name: "Atlas",
          role: "Crew lead",
          status: "running",
          task: "Coordinating the settings consolidation",
        }}
        members={[
          {
            name: "Explorer",
            role: "Repository analysis",
            status: "complete",
            task: "Identified 14 affected files",
          },
          {
            name: "Builder",
            role: "Implementation",
            status: "running",
            task: "Merging the settings panels",
            progress: 62,
          },
          {
            name: "Reviewer",
            role: "Quality checks",
            status: "idle",
            task: "Waiting on the Builder handoff",
          },
          {
            name: "Tester",
            role: "Verification",
            status: "paused",
            task: "CI queue is backed up",
            progress: 24,
          },
        ]}
      />
    </div>
  )
}
