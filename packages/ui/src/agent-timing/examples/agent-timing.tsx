import { AgentTiming } from "@kumi/ui/agent-timing"

export default function AgentTimingDemo() {
  return (
    <AgentTiming
      title="Multi-agent signal timing"
      subtitle="Hover waveform to scrub"
      totalDuration={120}
      lanes={[
        {
          id: "orch",
          agent: "Orchestrator",
          segments: [
            { at: 0, state: "think" },
            { at: 20, state: "tool" },
            { at: 40, state: "idle" },
            { at: 90, state: "think" },
            { at: 112, state: "idle" },
          ],
        },
        {
          id: "patch",
          agent: "Patcher",
          segments: [
            { at: 0, state: "idle" },
            { at: 40, state: "think" },
            { at: 58, state: "tool" },
            { at: 90, state: "idle" },
          ],
        },
      ]}
      handoffs={[
        { at: 40, from: "orch", to: "patch" },
        { at: 90, from: "patch", to: "orch" },
      ]}
    />
  )
}
