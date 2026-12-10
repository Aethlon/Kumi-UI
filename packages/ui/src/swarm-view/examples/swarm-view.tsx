import * as React from "react"

import { SwarmView } from "@kumi/ui/swarm-view"

export default function SwarmViewDemo() {
  const [selected, setSelected] = React.useState("Researcher")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <SwarmView
        title="Launch swarm"
        selectedName={selected}
        onSelect={(member) => setSelected(member.name)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {selected.toUpperCase()}
      </p>
    </div>
  )
}
