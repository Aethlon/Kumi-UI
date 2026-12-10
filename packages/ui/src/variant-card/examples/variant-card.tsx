import * as React from "react"

import { VariantCard } from "@kumi/ui/variant-card"

function VariantCardExample() {
  const [selected, setSelected] = React.useState(false)
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <VariantCard
        name="Variant B"
        slot="B"
        description="Shorter headline, social proof first"
        defaultWeight={30}
        metric="Conversion"
        metricValue="4.8%"
        tone="emerald"
        selected={selected}
        onSelect={(next) => {
          setSelected(next)
          setLast(next ? "selected" : "deselected")
        }}
        onWeightChange={(weight) => setLast(`weight=${weight}%`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST CHANGE / {last.toUpperCase()}
      </p>
    </div>
  )
}

export { VariantCardExample }
export default VariantCardExample
