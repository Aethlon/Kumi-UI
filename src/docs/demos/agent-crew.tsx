import { AgentCrew } from "@/components/ui/agent-crew"

export default function AgentCrewDemo() {
  return (
    <AgentCrew
      lead={{
        name: "Atlas",
        role: "Crew lead",
        status: "running",
        task: "Coordinating the settings consolidation",
      }}
      members={[
        {
          name: "Explorer",
          role: "Repository analysis",
          status: "complete",
          task: "Identified 14 affected files",
        },
        {
          name: "Builder",
          role: "Implementation",
          status: "running",
          task: "Merging the settings panels",
        },
        {
          name: "Reviewer",
          role: "Quality checks",
          status: "idle",
          task: "Waiting on the Builder handoff",
        },
        {
          name: "Tester",
          role: "Verification",
          status: "paused",
          task: "CI queue is backed up",
        },
      ]}
    />
  )
}
