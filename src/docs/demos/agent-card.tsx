import { AgentCard } from "@/components/ui/agent-card"

export default function AgentCardDemo() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <AgentCard
        name="Explorer"
        role="Repository analysis"
        status="complete"
        task="Identified 14 affected files"
        progress={100}
        meta="TOOLS / 3 · CONTEXT / 12.4K"
      />
      <AgentCard
        name="Builder"
        role="Implementation"
        status="running"
        task="Implementing the settings consolidation"
        progress={62}
        meta="TOOLS / 7 · CONTEXT / 41.2K"
      />
    </div>
  )
}
