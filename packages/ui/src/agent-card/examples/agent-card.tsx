import { AgentCard } from "@kumi/ui/agent-card"
import type { Status } from "@kumi/ui/status-indicator"
import { useDemoValues } from "@kumi/ui/playground"

type AgentCardValues = { status: Status; progress: number }

const TASKS: Partial<Record<Status, string>> = {
  running: "Implementing the settings consolidation",
  complete: "Identified 14 affected files",
  paused: "Waiting on operator input",
  error: "Tool call failed — retry available",
  idle: "Queued for the next task",
  online: "Monitoring the relay grid",
  busy: "Running telemetry sweep",
  offline: "Agent unreachable",
}

export default function AgentCardDemo() {
  const v = useDemoValues<AgentCardValues>("agent-card")

  return (
    <AgentCard
      name="Builder"
      role="Implementation"
      status={v.status}
      task={TASKS[v.status] ?? "Implementing the settings consolidation"}
      progress={v.progress}
      meta="TOOLS / 7 · CONTEXT / 41.2K"
    />
  )
}
