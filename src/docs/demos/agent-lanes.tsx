import { AgentLanes } from "@/components/ui/agent-lanes"

export default function AgentLanesDemo() {
  return (
    <AgentLanes
      title="Run #A013F — live lanes"
      ruler={["0s", "30s", "1m", "1m 30s", "2m", "2m 30s", "now"]}
      agents={[
        {
          name: "Orchestrator",
          role: "Plans and delegates",
          events: [
            { start: 0, duration: 0.06, label: "Plan run", status: "done" },
            { start: 0.06, duration: 0.04, label: "Dispatch researcher", status: "done" },
            { start: 0.62, duration: 0.08, label: "Review coder output", status: "done" },
            { start: 0.82, duration: 0.18, label: "Await reviewer", status: "blocked" },
          ],
        },
        {
          name: "Researcher",
          role: "Repository analysis",
          events: [
            { start: 0.08, duration: 0.22, label: "Retrieve relay contracts", status: "done" },
            { start: 0.32, duration: 0.14, label: "Summarise findings", status: "done" },
          ],
        },
        {
          name: "Coder",
          role: "Implementation",
          events: [
            { start: 0.4, duration: 0.3, label: "Apply heartbeat patch", status: "done" },
            { start: 0.72, duration: 0.26, label: "Run test suite", status: "running" },
          ],
        },
        {
          name: "Reviewer",
          role: "Checks the diff",
          events: [
            { start: 0.86, duration: 0.12, label: "Queue diff review", status: "pending" },
          ],
        },
      ]}
    />
  )
}
