import { AgentStateMachine } from "@/components/ui/agent-state-machine"

export default function AgentStateMachineDemo() {
  return (
    <AgentStateMachine
      title="Run #A013F — states"
      nodes={[
        { id: "queued", label: "Queued", state: "done" },
        { id: "researching", label: "Researching", state: "done" },
        { id: "planning", label: "Planning", state: "done" },
        { id: "implementing", label: "Implementing", state: "current" },
        { id: "awaiting-approval", label: "Awaiting approval", state: "pending" },
        { id: "reviewing", label: "Reviewing", state: "pending" },
        { id: "done", label: "Done", state: "pending" },
      ]}
      transitions={[
        { from: "queued", to: "researching", count: 1 },
        { from: "researching", to: "planning", count: 1 },
        { from: "planning", to: "implementing", count: 1 },
        { from: "implementing", to: "awaiting-approval", count: 3 },
        { from: "implementing", to: "implementing", count: 4 },
        { from: "implementing", to: "researching", count: 2 },
        { from: "awaiting-approval", to: "reviewing", count: 2 },
        { from: "reviewing", to: "implementing", count: 1 },
        { from: "reviewing", to: "done", count: 1 },
      ]}
    />
  )
}
