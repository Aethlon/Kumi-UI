import { AgentTimeSplit } from "@kumi/ui/agent-time-split"

export default function AgentTimeSplitDemo() {
  return (
    <AgentTimeSplit
      buckets={[
        { id: "work", label: "Working", seconds: 48, intensity: 1 },
        { id: "tools", label: "Tool calls", seconds: 32, intensity: 0.72 },
        { id: "wait", label: "Waiting on you", seconds: 19, intensity: 0.45 },
        { id: "idle", label: "Idle", seconds: 9, intensity: 0.22 },
      ]}
    />
  )
}
