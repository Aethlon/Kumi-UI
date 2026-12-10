import * as React from "react"

import { StageTracker } from "@kumi/ui/stage-tracker"

function StageTrackerExample() {
  const [selected, setSelected] = React.useState("none")
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <StageTracker onSelectStage={(stage) => setSelected(stage.id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED STAGE / {selected.toUpperCase()}
      </p>
    </div>
  )
}

export { StageTrackerExample }
export default StageTrackerExample
