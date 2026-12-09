import { AgentBranches } from "@kumi/ui/agent-branches"

export default function AgentBranchesDemo() {
  return (
    <AgentBranches
      title="Execution branches"
      subtitle="Run #A013F · fork & join"
      lanes={[
        {
          id: "lead",
          agent: "Orchestrator",
          nodes: [
            { id: "n1", label: "Plan DAG", status: "done", duration: "1.2s", detail: "Partitioned checkout audit into parallel lanes", contextKept: "Full seed" },
            { id: "n2", label: "Fork 2×", status: "done", duration: "0.4s", detail: "Spawned Researcher and Patcher worktrees" },
            { id: "n3", label: "2/2 join", status: "waiting", detail: "Lead holds merge gate until unit specs settle" },
            { id: "n4", label: "Publish", status: "waiting", detail: "Ready to tag build #420" },
          ],
        },
        {
          id: "res",
          agent: "Researcher",
          forkAfter: 1,
          rejoinsAt: 3,
          nodes: [
            { id: "r1", label: "Scan spans", status: "done", duration: "3.1s", detail: "Analyzed 312 trace events across eu-west", contextKept: "Trimmed logs" },
            { id: "r2", label: "Root cause", status: "done", duration: "1.9s", detail: "Confirmed unbounded backoff retry storm" },
          ],
        },
        {
          id: "pat",
          agent: "Patcher",
          forkAfter: 1,
          rejoinsAt: 3,
          nodes: [
            { id: "p1", label: "Edit retry", status: "done", duration: "2.4s", detail: "Added 5s cap + jitter in retry.ts", contextKept: "Full diff" },
            { id: "p2", label: "Vitest 42", status: "running", duration: "4.8s", detail: "Running unit verification suite (38 / 42 green)" },
          ],
        },
      ]}
    />
  )
}
