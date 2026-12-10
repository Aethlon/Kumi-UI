import * as React from "react"

import { ExperimentPanel } from "@kumi/ui/experiment-panel"
import type { ExperimentPanelVariant } from "@kumi/ui/experiment-panel"

function ExperimentPanelExample() {
  const [last, setLast] = React.useState("balanced")
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <ExperimentPanel
        onWeightsChange={(variants: ExperimentPanelVariant[]) => {
          const total = variants.reduce((sum, entry) => sum + entry.weight, 0)
          const b = variants.find((entry) => entry.id === "b")
          setLast(`total=${total}% b=${b?.weight ?? 0}%`)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        LAST CHANGE / {last.toUpperCase()}
      </p>
    </div>
  )
}

export { ExperimentPanelExample }
export default ExperimentPanelExample
