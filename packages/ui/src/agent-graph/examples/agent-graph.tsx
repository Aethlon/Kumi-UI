import { AgentGraph } from "@kumi/ui/agent-graph"

export default function AgentGraphDemo() {
  return (
    <AgentGraph
      title="Agent mesh"
      subtitle="Run #A013F topology"
      nodes={[
        { id: "lead", label: "Orchestrator", kind: "agent", status: "running", calls: 12, cost: "$0.14", detail: "Coordinating patch & canary checks" },
        { id: "qa", label: "Verifier", kind: "agent", status: "attention", calls: 5, cost: "$0.06", detail: "Awaiting prod canary gate approval" },
        { id: "sec", label: "Auditor", kind: "agent", status: "done", calls: 3, cost: "$0.04", detail: "Cleared security static scan" },
        { id: "git", label: "git.diff", kind: "tool", status: "done", calls: 8, detail: "3 modified files indexed" },
        { id: "db", label: "sql.query", kind: "tool", status: "running", calls: 6, detail: "Streaming span latency histogram" },
        { id: "vitest", label: "vitest.run", kind: "tool", status: "attention", calls: 2, detail: "Suite passed · needs review sign-off" },
        { id: "op", label: "Operator", kind: "user", status: "attention", detail: "Human-in-the-loop approver" },
      ]}
      edges={[
        { from: "lead", to: "qa", active: true },
        { from: "lead", to: "sec" },
        { from: "lead", to: "git" },
        { from: "lead", to: "db", active: true },
        { from: "qa", to: "vitest", active: true },
        { from: "qa", to: "op", active: true },
        { from: "sec", to: "git" },
      ]}
    />
  )
}
