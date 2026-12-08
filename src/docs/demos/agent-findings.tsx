import { AgentFindings } from "@/components/ui/agent-findings"

export default function AgentFindingsDemo() {
  return (
    <AgentFindings
      title="Run #A013F · RELAY-0420"
      agents={[
        { agent: "Researcher", progress: 1, status: "complete" },
        { agent: "Coder", progress: 0.64, status: "running" },
        { agent: "Reviewer", progress: 0.12, status: "running" },
        { agent: "Orchestrator", progress: 0.85, status: "running" },
      ]}
      findings={[
        {
          id: "f1",
          agent: "Researcher",
          severity: "crit",
          text: "Retry loop in checkout/retry.ts has no backoff cap — this is the RELAY-0420 storm.",
          time: "08:41:52",
        },
        {
          id: "f2",
          agent: "Coder",
          severity: "warn",
          text: "Patch caps backoff at 2s with jitter; legacy retry path still reachable from flags.",
          time: "08:44:17",
        },
        {
          id: "f3",
          agent: "Reviewer",
          severity: "info",
          text: "Rollback note missing from the runbook — needed before ship.",
          time: "08:45:03",
        },
        {
          id: "f4",
          agent: "Orchestrator",
          severity: "info",
          text: "Run #A013F checkpoint saved — 3 of 4 agents reporting.",
          time: "08:45:20",
        },
      ]}
    />
  )
}
