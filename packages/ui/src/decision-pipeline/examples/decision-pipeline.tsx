import { useEffect, useState } from "react"

import { DecisionPipeline, type DecisionPipelineStep } from "@kumi/ui/decision-pipeline"

const BASE_STEPS: Omit<DecisionPipelineStep, "status">[] = [
  { label: "Classify intent", value: "latency_investigation", cost: "$0.004", tokens: 812 },
  { label: "Read traces", value: "trace RELAY-0420 · 3 spans", cost: "$0.011", tokens: 2048 },
  { label: "Draft patch", value: "checkout/retry.ts", cost: "$0.023", tokens: 1322 },
  { label: "Verify diff", value: "tests pending", cost: "—" },
  { label: "Reply", value: "summary pending", cost: "—" },
]

export default function DecisionPipelineDemo() {
  const [active, setActive] = useState(2)
  const [handoff, setHandoff] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (handoff || paused) return
    if (typeof window === "undefined" || !window.matchMedia) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(
      () => setActive((value) => (value + 1) % (BASE_STEPS.length + 1)),
      2600,
    )
    return () => window.clearInterval(timer)
  }, [handoff, paused])

  const steps: DecisionPipelineStep[] = BASE_STEPS.map((step, index) => ({
    ...step,
    status: index < active ? "done" : index === active ? "running" : "pending",
  }))

  return (
    <div
      className="flex w-full max-w-2xl flex-col gap-4"
      onPointerDown={() => setHandoff(true)}
      onKeyDown={() => setHandoff(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <DecisionPipeline
        request="Investigate the RELAY-0420 latency spike and patch the retry storm in checkout."
        steps={steps}
      />
      <DecisionPipeline
        title="Completed run"
        request="Refund the duplicate charge on invoice INV-88 from run #A013F?"
        steps={[
          { label: "Match invoice", status: "done", value: "INV-88 · duplicate", cost: "$0.003", tokens: 640 },
          { label: "Check ledger", status: "done", value: "charged twice", cost: "$0.007", tokens: 1180 },
          { label: "Issue refund", status: "done", value: "refund queued", cost: "$0.005", tokens: 905 },
        ]}
      />
    </div>
  )
}
