import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentRosterItem, type AgentRosterItemData } from "@kumi/ui/agent-roster-item"

const AGENTS: AgentRosterItemData[] = [
  { name: "Researcher", role: "Web research", task: "SCAN / 24 SOURCES", status: "running", model: "spark-4" },
  { name: "Scribe", role: "Drafting", task: "DRAFT / SECTION 3", status: "paused", model: "terra-2" },
  { name: "Scout", role: "Monitoring", task: "WATCH / ISSUE #482", status: "waiting", model: "auto" },
]

/* Calm deterministic loop: advances every 2.6s, pauses on hover/focus and hands
   over for good after the first user interaction. No loop under reduced motion. */
function useLivingLoop(length: number, intervalMs = 2600) {
  const reduceMotion = useReducedMotion()
  const [step, setStep] = React.useState(0)
  const [held, setHeld] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)

  React.useEffect(() => {
    if (engaged || held || reduceMotion || length <= 1) return
    const id = window.setInterval(() => setStep((current) => (current + 1) % length), intervalMs)
    return () => window.clearInterval(id)
  }, [engaged, held, reduceMotion, length, intervalMs])

  return {
    step,
    handOver: () => setEngaged(true),
    holdProps: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      onFocus: () => setHeld(true),
      onBlur: () => setHeld(false),
    },
  }
}

export default function AgentRosterItemDemo() {
  const { step, handOver, holdProps } = useLivingLoop(AGENTS.length)
  const [picked, setPicked] = React.useState<string | null>(null)
  const selected = picked ?? AGENTS[step]?.name ?? AGENTS[0]?.name

  return (
    <div
      {...holdProps}
      onPointerDownCapture={handOver}
      onKeyDownCapture={handOver}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <ul className="grid gap-1" aria-label="Agent roster">
        {AGENTS.map((agent) => (
          <AgentRosterItem
            key={agent.name}
            agent={agent}
            selected={selected === agent.name}
            onSelect={(next) => setPicked(next.name)}
          />
        ))}
      </ul>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {(selected ?? "none").toUpperCase()}
      </p>
    </div>
  )
}
