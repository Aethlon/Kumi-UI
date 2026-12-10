import { useEffect, useState } from "react"

import { DecisionLoop, type DecisionLoopOutcome } from "@kumi/ui/decision-loop"

const OUTCOMES: DecisionLoopOutcome[] = ["pending", "pass", "fail"]

export default function DecisionLoopDemo() {
  const [step, setStep] = useState(0)
  const [handoff, setHandoff] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (handoff || paused) return
    if (typeof window === "undefined" || !window.matchMedia) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => setStep((value) => (value + 1) % OUTCOMES.length), 2600)
    return () => window.clearInterval(timer)
  }, [handoff, paused])

  return (
    <div
      className="w-full max-w-md"
      onPointerDown={() => setHandoff(true)}
      onKeyDown={() => setHandoff(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <DecisionLoop
        title="Release confidence loop"
        outcome={OUTCOMES[step]}
        evaluateLabel="All checks green?"
        actionLabel="Promote to production"
        humanLabel="Page the on-call"
        stages={[
          { label: "Observe", detail: "Collect signals from the last hour", state: "done" },
          { label: "Propose", detail: "Draft the next release candidate", state: "done" },
          { label: "Evaluate", detail: "Run the quality gate on the candidate", state: "current" },
          { label: "Act", detail: "Promote, or loop back with findings", state: "pending" },
        ]}
      />
    </div>
  )
}
