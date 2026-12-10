import * as React from "react"

import { DensityMenu, type DensityMode } from "@kumi/ui/density-menu"

const ROW_CLASS: Record<DensityMode, string> = {
  comfortable: "h-11 px-3",
  compact: "h-7 px-3",
  spacious: "h-14 px-3",
}

export default function DensityMenuDemo() {
  const [density, setDensity] = React.useState<DensityMode>("comfortable")

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <DensityMenu value={density} onValueChange={(value) => setDensity(value)} />
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          DENSITY / {density.toUpperCase()}
        </p>
      </div>
      <div className="grid gap-1" aria-hidden>
        {["RELAY-0420", "RELAY-0421"].map((id) => (
          <div key={id} className={`flex items-center rounded-lg border border-border/35 bg-card ${ROW_CLASS[density]}`}>
            <span className="truncate font-dotmatrix text-xs text-muted-foreground">{id}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
