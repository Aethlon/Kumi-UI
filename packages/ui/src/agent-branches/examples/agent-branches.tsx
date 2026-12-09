import { AgentBranches } from "@kumi/ui/agent-branches"

export default function AgentBranchesDemo() {
  return (
    <AgentBranches
      title="Run #A013F · fork / join"
      lanes={[
        {
          id: "lead",
          agent: "Orchestrator",
          nodes: [
            { id: "n1", label: "Plan", status: "done", duration: "1.2s", detail: "Split repository audit into 3 parallel shards" },
            { id: "n2", label: "Dispatch", status: "done", duration: "0.4s", detail: "Spawned Researcher and Patcher branches" },
            { id: "n3", label: "Waiting join", status: "waiting", detail: "Holding merge until Patcher passes checks" },
            { id: "n4", label: "Publish", status: "waiting", detail: "Final diff review & release tag" },
          ],
        },
        {
          id: "res",
          agent: "Researcher",
          forkAfter: 1,
          rejoinsAt: 3,
          nodes: [
            { id: "r1", label: "Trace", status: "done", duration: "3.1s", detail: "Scanned 148 trace spans across eu-west" },
            { id: "r2", label: "Summary", status: "done", duration: "1.9s", detail: "Committed root-cause note to shared memory" },
          ],
        },
        {
          id: "pat",
          agent: "Patcher",
          forkAfter: 1,
          rejoinsAt: 3,
          nodes: [
            { id: "p1", label: "Edit diff", status: "done", duration: "2.4s", detail: "Added exponential cap in retry.ts" },
            { id: "p2", label: "Run tests", status: "running", duration: "4.8s", detail: "Running unit suite (34 / 42 passing)" },
          ],
        },
      ]}
    />
  )
}
