import * as React from "react"

import { PipelineView } from "@kumi/ui/pipeline-view"

function PipelineViewExample() {
  const [selected, setSelected] = React.useState("none")
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <PipelineView onSelectStage={(stage) => setSelected(stage.id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED STAGE / {selected.toUpperCase()}
      </p>
    </div>
  )
}

export { PipelineViewExample }
export default PipelineViewExample
