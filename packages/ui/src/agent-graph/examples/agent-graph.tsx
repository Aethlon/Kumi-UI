import { AgentGraph } from "@kumi/ui/agent-graph"

export default function AgentGraphDemo() {
  return (
    <AgentGraph
      nodes={[
        { id: "lead", label: "Orchestrator", kind: "agent", status: "running", calls: 12 },
        { id: "qa", label: "Verifier", kind: "agent", status: "attention", calls: 5 },
        { id: "sec", label: "Security", kind: "agent", status: "done", calls: 3 },
        { id: "git", label: "git.diff", kind: "tool", status: "done", calls: 8 },
        { id: "db", label: "sql.query", kind: "tool", status: "running", calls: 6 },
        { id: "vitest", label: "test.run", kind: "tool", status: "attention", calls: 2 },
      ]}
      edges={[
        { from: "lead", to: "git", active: false },
        { from: "lead", to: "db", active: true },
        { from: "qa", to: "vitest", active: true },
        { from: "sec", to: "git", active: false },
      ]}
    />
  )
}
