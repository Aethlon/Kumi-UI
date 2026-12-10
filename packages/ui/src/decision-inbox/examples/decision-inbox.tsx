import { useEffect, useState } from "react"

import { DecisionInbox } from "@kumi/ui/decision-inbox"

const ITEMS = [
  { id: "d1", prompt: "Roll out backoff patch to us-east-1 tonight?", optionA: "Wait for morning", optionB: "Deploy canary" },
  { id: "d2", prompt: "Keep 30d span archive in cold storage?", optionA: "Purge older", optionB: "Archive cold" },
  { id: "d3", prompt: "Page the on-call for the retry spike?", optionA: "Page now", optionB: "Watch one hour" },
]

const SCENARIO_LENGTHS = [2, 3, 1]

export default function DecisionInboxDemo() {
  const [step, setStep] = useState(0)
  const [handoff, setHandoff] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (handoff || paused) return
    if (typeof window === "undefined" || !window.matchMedia) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(
      () => setStep((value) => (value + 1) % SCENARIO_LENGTHS.length),
      2600,
    )
    return () => window.clearInterval(timer)
  }, [handoff, paused])

  const count = SCENARIO_LENGTHS[step] as number

  return (
    <div
      className="w-full max-w-lg"
      onPointerDown={() => setHandoff(true)}
      onKeyDown={() => setHandoff(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <DecisionInbox key={step} items={ITEMS.slice(0, count)} onDecide={() => setHandoff(true)} />
    </div>
  )
}
