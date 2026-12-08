import { DecisionLoop } from "@/components/ui/decision-loop"

export default function DecisionLoopDemo() {
  return (
    <DecisionLoop
      title="Release confidence loop"
      outcome="pending"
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
  )
}
