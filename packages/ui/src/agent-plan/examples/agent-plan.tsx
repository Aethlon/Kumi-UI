import { AgentPlan } from "@kumi/ui/agent-plan"

export default function AgentPlanDemo() {
  return (
    <AgentPlan
      steps={[
        { id: "1", title: "Inspect git diff & changed tokens", status: "done", elapsed: "0.9s" },
        { id: "2", title: "Run affected component tests", status: "failed", elapsed: "2.4s" },
        { id: "3", title: "Generate updated type exports", status: "pending" },
        { id: "4", title: "Open PR checklist summary", status: "pending" },
      ]}
    />
  )
}
