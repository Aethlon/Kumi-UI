import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentControls } from "@kumi/ui/agent-controls"
import { AgentSwarm } from "@kumi/ui/agent-swarm"

const MEMBERS = [
  { name: "Researcher", role: "Web research", status: "running" as const },
  { name: "Scribe", role: "Drafting", status: "paused" as const },
  { name: "Scout", role: "Monitoring", status: "waiting" as const },
]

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

export default function AgentSwarmDemo() {
  const { step, handOver, holdProps } = useLivingLoop(MEMBERS.length)
  const [picked, setPicked] = React.useState<string | null>(null)
  const selected = picked ?? MEMBERS[step]?.name ?? MEMBERS[0]!.name

  return (
    <div
      {...holdProps}
      onPointerDownCapture={handOver}
      onKeyDownCapture={handOver}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <AgentSwarm
        name="Launch swarm"
        description="Three agents shipping the launch brief together."
        members={MEMBERS}
        selectedName={selected}
        onSelectMember={(member) => setPicked(member.name)}
        footer={<AgentControls agentName="Launch swarm" stepLabel="PHASE 2 / 5" />}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED MEMBER / {selected.toUpperCase()}
      </p>
    </div>
  )
}
