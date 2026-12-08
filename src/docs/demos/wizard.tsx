import { Wizard } from "@/components/ui/wizard"

const BODIES = [
  "Name the workspace and pick the region your relays will run in.",
  "Connect relay-07 and grant the planner read access.",
  "Review the setup, then launch the first run.",
]

export default function WizardDemo() {
  return (
    <Wizard
      steps={[
        { title: "Workspace", description: "Name and region" },
        { title: "Relay", description: "Connect a relay" },
        { title: "Review", description: "Check and launch" },
      ]}
    >
      {(step) => (
        <div className="grid gap-2">
          <p className="text-sm font-normal text-muted-foreground">{BODIES[step]}</p>
          <p className="font-dotmatrix text-xs text-muted-foreground">STEP {step + 1} OF 3</p>
        </div>
      )}
    </Wizard>
  )
}
