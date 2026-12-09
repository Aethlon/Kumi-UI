import { HandoffSwimlanes } from "@kumi/ui/handoff-swimlanes"

export default function HandoffSwimlanesDemo() {
  return (
    <HandoffSwimlanes
      title="Execution swimlanes"
      subtitle="Click the diamond gate to approve"
      lanes={["Operator", "Orchestrator", "Patcher", "Shell"]}
      steps={[
        { id: "s1", lane: "Operator", label: "Prompt run", col: 0, nextIds: ["s2"] },
        { id: "s2", lane: "Orchestrator", label: "Plan DAG", col: 1, nextIds: ["s3"] },
        { id: "s3", lane: "Patcher", label: "Edit retry.ts", col: 2, nextIds: ["s4"] },
        { id: "s4", lane: "Operator", label: "Prod gate", col: 3, kind: "approval", nextIds: ["s5"] },
        { id: "s5", lane: "Shell", label: "Deploy canary", col: 4 },
      ]}
    />
  )
}
