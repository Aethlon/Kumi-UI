import * as React from "react"

import { ApprovalFlow } from "@kumi/ui/approval-flow"
import type { ApprovalFlowStep } from "@kumi/ui/approval-flow"

const INITIAL: ApprovalFlowStep[] = [
  { id: "requested", label: "Requested", description: "Atlas asked to deploy RELAY-0420.", state: "done", time: "09:12" },
  { id: "risk", label: "Risk check", description: "Automated checks passed with no findings.", state: "done", time: "09:13" },
  { id: "review", label: "Human review", description: "Waiting on the on-call reviewer.", state: "current" },
  { id: "approved", label: "Approved", description: "Decision recorded with the requester.", state: "upcoming" },
  { id: "executing", label: "Executing", description: "Deploy runs once approved.", state: "upcoming" },
]

export default function ApprovalFlowDemo() {
  const [steps, setSteps] = React.useState(INITIAL)
  const [log, setLog] = React.useState("Human review is the current step.")

  function advance() {
    const at = steps.findIndex((s) => s.state === "current")
    if (at === -1) return
    const next = steps.map((s, i) =>
      i === at ? { ...s, state: "done" as const, time: "now" } : i === at + 1 ? { ...s, state: "current" as const } : s,
    )
    setSteps(next)
    setLog(at + 1 >= next.length ? "Flow complete — deploy executing." : `${next[at].label} done, ${next[at + 1]?.label} is current.`)
  }

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <ApprovalFlow steps={steps} subtitle="Deploy RELAY-0420 to production" onAdvance={advance} advanceLabel="Complete current step" />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
