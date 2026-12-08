import { AgentActivityStream } from "@/components/ui/agent-activity-stream"

export default function AgentActivityStreamDemo() {
  return (
    <AgentActivityStream
      events={[
        { time: "08:41:32", label: "Dispatch — playbook PB-09 compiled", actor: "ORCHESTRATOR" },
        { time: "08:41:40", label: "Vector search — 128 chunks retrieved", actor: "EXPLORER", live: true },
        { time: "08:41:43", label: "fetch_telemetry on RELAY-0420", actor: "BUILDER" },
      ]}
    />
  )
}
