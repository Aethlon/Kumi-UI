import { AgentSequence } from "@/components/ui/agent-sequence"

export default function AgentSequenceDemo() {
  return (
    <AgentSequence
      title="Run #A013F — handoffs"
      participants={[
        { id: "orchestrator", label: "Orchestrator" },
        { id: "researcher", label: "Researcher" },
        { id: "coder", label: "Coder" },
        { id: "reviewer", label: "Reviewer" },
      ]}
      messages={[
        { from: "orchestrator", to: "researcher", label: "dispatch · retrieve relay contracts", type: "call" },
        { from: "researcher", to: "orchestrator", label: "128 chunks · 3 files", type: "reply" },
        { from: "orchestrator", to: "coder", label: "implement heartbeat fix", type: "call" },
        { from: "coder", to: "orchestrator", label: "test suite · 2 failing", type: "retry" },
        { from: "coder", to: "orchestrator", label: "retry · bun test relay", type: "retry" },
        { from: "coder", to: "orchestrator", label: "214 passing", type: "reply" },
        { from: "orchestrator", to: "reviewer", label: "review diff · PR #412", type: "call" },
        { from: "reviewer", to: "orchestrator", label: "approved · 1 nit", type: "reply" },
      ]}
    />
  )
}
