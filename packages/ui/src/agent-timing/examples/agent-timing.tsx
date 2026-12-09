import { AgentTiming } from "@kumi/ui/agent-timing"

export default function AgentTimingDemo() {
  return (
    <AgentTiming
      totalDuration={100}
      lanes={[
        {
          id: "orch",
          agent: "Orchestrator",
          segments: [
            { at: 0, state: "think" },
            { at: 18, state: "tool" },
            { at: 32, state: "idle" },
            { at: 78, state: "think" },
            { at: 92, state: "idle" },
          ],
        },
        {
          id: "patch",
          agent: "Patcher",
          segments: [
            { at: 0, state: "idle" },
            { at: 32, state: "think" },
            { at: 46, state: "tool" },
            { at: 78, state: "idle" },
          ],
        },
      ]}
      handoffs={[{ at: 32, from: "orch", to: "patch" }, { at: 78, from: "patch", to: "orch" }]}
    />
  )
}
