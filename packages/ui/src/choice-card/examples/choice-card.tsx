import * as React from "react"

import { ChoiceCard } from "../choice-card"

const SIZES = [
  { value: "small", title: "Small", description: "Up to 5 seats", meta: "S" },
  { value: "medium", title: "Medium", description: "6 to 20 seats", meta: "M" },
  { value: "large", title: "Large", description: "21 seats and up", meta: "L" },
]

export default function ChoiceCardExample() {
  const [selected, setSelected] = React.useState("medium")
  return (
    <div className="grid w-full max-w-sm gap-2" role="group" aria-label="Team size">
      {SIZES.map((size) => (
        <ChoiceCard
          key={size.value}
          name="team-size"
          value={size.value}
          title={size.title}
          description={size.description}
          meta={size.meta}
          checked={selected === size.value}
          onCheckedChange={(_, value) => setSelected(value)}
        />
      ))}
      <p className="font-dotmatrix text-xs text-muted-foreground">SELECTED: {selected.toUpperCase()}</p>
    </div>
  )
}
