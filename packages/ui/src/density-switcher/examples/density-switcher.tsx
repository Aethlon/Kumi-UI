import { useState } from "react"

import { DensitySwitcher, type Density } from "@kumi/ui/density-switcher"

const ROWS = ["Alpha run", "Beta build", "Gamma check"]
const PAD: Record<Density, string> = {
  comfortable: "px-3 py-3",
  cozy: "px-3 py-2",
  compact: "px-3 py-1",
}

export default function DensitySwitcherExample() {
  const [density, setDensity] = useState<Density>("comfortable")

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <DensitySwitcher value={density} onValueChange={setDensity} />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          DENSITY · {density.toUpperCase()}
        </span>
      </div>
      <ul className="grid min-w-0 gap-1">
        {ROWS.map((row) => (
          <li
            key={row}
            className={`rounded-lg border border-border/35 bg-card text-sm font-normal text-foreground transition-[padding] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none ${PAD[density]}`}
          >
            {row}
          </li>
        ))}
      </ul>
      <DensitySwitcher size="sm" label="Small density" />
    </div>
  )
}
