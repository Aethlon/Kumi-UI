import { DecisionCard } from "@/components/ui/decision-card"

export default function DecisionCardDemo() {
  return (
    <DecisionCard
      prompt="Ship the settings consolidation to production?"
      options={[
        {
          id: "ship",
          label: "Ship now",
          description: "Deploy RELAY-0420 with the new configuration",
        },
        {
          id: "canary",
          label: "Canary first",
          description: "Roll out to one relay, watch metrics for an hour",
        },
        {
          id: "hold",
          label: "Hold",
          description: "Wait for the Explorer review to finish",
        },
      ]}
      defaultSelectedId="canary"
      onSubmit={() => undefined}
    />
  )
}
