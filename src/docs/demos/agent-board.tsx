import { AgentBoard } from "@/components/ui/agent-board"

export default function AgentBoardDemo() {
  return (
    <AgentBoard
      tasks={[
        { id: "1", title: "Approve production deploy of RELAY-0420", agent: "Atlas", status: "needs", detail: "RELAY-0420 · 2 FILES" },
        { id: "2", title: "Confirm purge of 90-day telemetry", agent: "Scout", status: "needs", detail: "RETENTION · 1.2 GB" },
        { id: "3", title: "Index workspace search corpus", agent: "Relay", status: "running", detail: "1,284 CHUNKS · 62%" },
        { id: "4", title: "Flaky checkout test triage", agent: "Atlas", status: "running", detail: "RUN #4821 · STEP 3/5" },
        { id: "5", title: "Nightly eval sweep complete", agent: "Scout", status: "done", detail: "PASS 94% · 18 MIN" },
        { id: "6", title: "Token theme migration shipped", agent: "Relay", status: "done", detail: "SHIPPED · v2.4.0" },
      ]}
    />
  )
}
