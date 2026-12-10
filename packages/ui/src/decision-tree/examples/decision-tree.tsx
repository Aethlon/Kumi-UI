import { useEffect, useState } from "react"

import { DecisionTree } from "@kumi/ui/decision-tree"

const BRANCHES = [
  {
    label: "Rollback the new checkout",
    consequence: "Restores the previous flow in minutes; loses the experiment data collected so far.",
    risk: "low" as const,
  },
  {
    label: "Ship a patched variant",
    consequence: "Keeps the new flow with a fix for the payment step; needs a staged rollout.",
    risk: "medium" as const,
  },
  {
    label: "Disable checkout entirely",
    consequence: "Stops revenue while the team investigates; safest for data integrity, worst for sales.",
    risk: "high" as const,
  },
]

export default function DecisionTreeDemo() {
  const [step, setStep] = useState(0)
  const [handoff, setHandoff] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (handoff || paused) return
    if (typeof window === "undefined" || !window.matchMedia) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => setStep((value) => (value + 1) % BRANCHES.length), 2600)
    return () => window.clearInterval(timer)
  }, [handoff, paused])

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
      <DecisionTree
        key={step}
        root={{ label: "Checkout conversion dropped 4% this week — how should the agent respond?" }}
        branches={BRANCHES.map((branch, index) => ({ ...branch, chosen: index === step }))}
        onChoose={() => setHandoff(true)}
      />
    </div>
  )
}
