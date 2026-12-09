import { HandoffSwimlanes } from "@kumi/ui/handoff-swimlanes"

export default function HandoffSwimlanesDemo() {
  return (
    <HandoffSwimlanes
      lanes={["Operator", "Orchestrator", "Researcher", "Shell"]}
      steps={[
        { id: "s1", lane: "Operator", label: "Prompt run" },
        { id: "s2", lane: "Orchestrator", label: "Plan DAG" },
        { id: "s3", lane: "Researcher", label: "Inspect trace" },
        { id: "s4", lane: "Shell", label: "Apply migration" },
        { id: "s5", lane: "Operator", label: "Prod deploy", kind: "approval" },
      ]}
    />
  )
}
