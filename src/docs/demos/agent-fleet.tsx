import { AgentFleet } from "@/components/ui/agent-fleet"

export default function AgentFleetDemo() {
  return (
    <AgentFleet
      title="Run #A013F · RELAY-0420"
      agents={[
        {
          name: "Orchestrator",
          role: "Plans and delegates",
          status: "running",
          subagents: 4,
          cost: "$0.42",
          duration: "06:18",
          steps: [
            { label: "Researcher", detail: "DONE", status: "complete" },
            { label: "Coder", detail: "STEP 3/5", status: "running" },
            { label: "Reviewer", detail: "QUEUED", status: "idle" },
          ],
        },
        {
          name: "Researcher",
          role: "Traces and runbooks",
          status: "complete",
          subagents: 2,
          cost: "$0.18",
          duration: "02:41",
          steps: [
            { label: "Trace reader", detail: "1,284 CHUNKS", status: "complete" },
            { label: "Runbook summariser", detail: "RELAY-0420", status: "complete" },
          ],
        },
        {
          name: "Coder",
          role: "Writes the patch",
          status: "running",
          subagents: 3,
          cost: "$0.31",
          duration: "03:52",
          steps: [
            { label: "Editor", detail: "checkout/retry.ts", status: "running" },
            { label: "Test runner", detail: "QUEUED", status: "idle" },
          ],
        },
        {
          name: "Reviewer",
          role: "Checks the diff",
          status: "idle",
          cost: "$0.00",
          duration: "00:00",
        },
      ]}
    />
  )
}
