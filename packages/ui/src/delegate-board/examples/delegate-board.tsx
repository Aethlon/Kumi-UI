import { useEffect, useState } from "react"

import { DelegateBoard } from "@kumi/ui/delegate-board"

const AGENTS = [
  { id: "atlas", name: "Atlas", busyMinutes: 6 },
  { id: "scout", name: "Scout", busyMinutes: 14 },
  { id: "relay", name: "Relay", busyMinutes: 2 },
]

const TASKS = [
  { id: "t1", title: "Verify eu-west canary metrics", estimateMinutes: 4 },
  { id: "t2", title: "Audit retry token bucket limits", estimateMinutes: 7 },
  { id: "t3", title: "Generate release summary notes", estimateMinutes: 3 },
]

export default function DelegateBoardDemo() {
  const [step, setStep] = useState(0)
  const [handoff, setHandoff] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (handoff || paused) return
    if (typeof window === "undefined" || !window.matchMedia) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => setStep((value) => (value + 1) % (TASKS.length + 1)), 2600)
    return () => window.clearInterval(timer)
  }, [handoff, paused])

  const tasks = TASKS.map((task, index) =>
    index < step ? { ...task, assignedTo: AGENTS[index % AGENTS.length]?.id } : task,
  )

  return (
    <div
      className="w-full max-w-2xl"
      onPointerDown={() => setHandoff(true)}
      onKeyDown={() => setHandoff(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <DelegateBoard key={step} agents={AGENTS} tasks={tasks} />
    </div>
  )
}
