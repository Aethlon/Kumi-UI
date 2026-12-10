import * as React from "react"

import { SwarmGrid } from "@kumi/ui/swarm-grid"

export default function SwarmGridDemo() {
  const [selected, setSelected] = React.useState("Researcher")

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <SwarmGrid selectedName={selected} onSelect={(agent) => setSelected(agent.name)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {selected.toUpperCase()}
      </p>
    </div>
  )
}
