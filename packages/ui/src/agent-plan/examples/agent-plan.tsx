import { AgentPlan } from "@kumi/ui/agent-plan"

export default function AgentPlanDemo() {
  return (
    <AgentPlan
      title="Release audit plan"
      subtitle="Click a title to edit or run live"
      steps={[
        { id: "1", title: "Inspect git diff & semantic tokens", status: "done", elapsed: "0.9s", tool: "git.diff" },
        { id: "2", title: "Run pricing regression tests", status: "failed", elapsed: "2.4s", tool: "vitest.run", error: "EXIT 1 · Assertion mismatch on currency rounding" },
        { id: "3", title: "Generate updated type declarations", status: "pending", tool: "tsc" },
        { id: "4", title: "Draft release verification note", status: "pending", tool: "notes.write" },
      ]}
    />
  )
}
