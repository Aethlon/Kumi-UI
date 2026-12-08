import { AgentRoster } from "@/components/ui/agent-roster"

export default function AgentRosterDemo() {
  return (
    <div className="rounded-2xl bg-card p-2 shadow-[var(--shadow-card)]">
      <AgentRoster
        agents={[
          { name: "Orchestrator", role: "Task decomposition", status: "running", task: "3 / 5 steps" },
          { name: "Explorer", role: "Repository analysis", status: "complete" },
          { name: "Builder", role: "Implementation", status: "busy", task: "settings.tsx" },
          { name: "Reviewer", role: "Validation", status: "idle" },
        ]}
      />
    </div>
  )
}
