import { AgentSteering } from "@/components/ui/agent-steering"

export default function AgentSteeringDemo() {
  return (
    <AgentSteering
      notes={[
        {
          id: "n1",
          text: "Prefer the small patch over a rewrite",
          state: "queued",
        },
        {
          id: "n2",
          text: "Skip the telemetry purge until Priya confirms",
          state: "queued",
        },
        {
          id: "n3",
          text: "Ship behind the beta flag",
          state: "applied",
        },
      ]}
      planSteps={[
        "Read relay.ts contract",
        "Draft heartbeat patch",
        "Ship behind the beta flag",
      ]}
    />
  )
}
