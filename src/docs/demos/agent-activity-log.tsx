import { AgentActivityLog } from "@/components/ui/agent-activity-log"

export default function AgentActivityLogDemo() {
  return (
    <AgentActivityLog
      events={[
        { time: "09:02:14", kind: "step", actor: "Atlas", text: "Run started — playbook PB-09 compiled and assigned to the fleet." },
        { time: "09:02:31", kind: "tool", actor: "Scout", text: "Vector search returned 128 chunks for the workspace corpus." },
        { time: "09:03:08", kind: "tool", actor: "Relay", text: "fetch_telemetry completed for RELAY-0420 in 412 ms." },
        { time: "09:04:02", kind: "handoff", actor: "Atlas", text: "Handed the deploy brief to Relay with the approved window attached." },
        { time: "09:04:47", kind: "question", actor: "Relay", text: "Production window opens at 10:00 — should the deploy proceed now or wait?" },
        { time: "09:05:20", kind: "step", actor: "Relay", text: "Paused at the deploy gate and queued the question for the operator." },
      ]}
    />
  )
}
