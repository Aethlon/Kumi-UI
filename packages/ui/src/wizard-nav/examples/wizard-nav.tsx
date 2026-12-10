import * as React from "react"

import { WizardNav } from "@kumi/ui/wizard-nav"

const steps = [
  { id: "basics", label: "Basics", description: "Name the relay" },
  { id: "routing", label: "Routing", description: "Pick a channel" },
  { id: "confirm", label: "Confirm", description: "Review and finish" },
]

const panels = [
  "Name the relay and choose its workspace.",
  "Pick the routing channel the relay publishes to.",
  "Review the summary, then finish to create the relay.",
]

export default function WizardNavExample() {
  const [current, setCurrent] = React.useState(0)
  const [done, setDone] = React.useState(false)

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <WizardNav
        steps={steps}
        current={current}
        onCurrentChange={(index) => {
          setCurrent(index)
          setDone(false)
        }}
        onComplete={() => setDone(true)}
      >
        <div className="rounded-lg border border-border/35 bg-card px-3.5 py-3">
          <p className="text-sm font-normal text-muted-foreground">{panels[current]}</p>
        </div>
      </WizardNav>
      {done ? (
        <p role="status" className="font-dotmatrix text-xs text-rx-emerald">
          RELAY CREATED / WIZARD COMPLETE
        </p>
      ) : null}
    </div>
  )
}

export { WizardNavExample }
