import * as React from "react"

import { RadioCard } from "../radio-card"

const PLANS = [
  { value: "starter", title: "Starter", description: "For side projects", meta: "$0" },
  { value: "pro", title: "Pro", description: "For growing teams", meta: "$20" },
  { value: "team", title: "Team", description: "For companies", meta: "$49" },
]

export default function RadioCardExample() {
  const [selected, setSelected] = React.useState("pro")
  return (
    <div className="grid w-full max-w-sm gap-2" role="group" aria-label="Plan">
      {PLANS.map((plan) => (
        <RadioCard
          key={plan.value}
          value={plan.value}
          title={plan.title}
          description={plan.description}
          meta={plan.meta}
          checked={selected === plan.value}
          onCheckedChange={(_, value) => setSelected(value)}
        />
      ))}
      <p className="font-dotmatrix text-xs text-muted-foreground">SELECTED: {selected.toUpperCase()}</p>
    </div>
  )
}
