import { AgentCheckpoints } from "@/components/ui/agent-checkpoints"

export default function AgentCheckpointsDemo() {
  return (
    <AgentCheckpoints
      checkpoints={[
        { id: "cp1", label: "Plan approved", time: "00:01:12", note: "Scope locked to settings consolidation" },
        { id: "cp2", label: "Files mapped", time: "00:03:40", note: "14 files touched across 3 packages" },
        { id: "cp3", label: "First patch applied", time: "00:06:05", note: "Tests passing except theme snapshots" },
        { id: "cp4", label: "Review requested", time: "00:09:31", note: "Branched for a UI pass on the new cards" },
      ]}
    />
  )
}
