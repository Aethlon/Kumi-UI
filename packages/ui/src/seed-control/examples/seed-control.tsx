import * as React from "react"

import { SeedControl } from "@kumi/ui/seed-control"
import { Button } from "@kumi/ui/button"

function SeedControlExample() {
  const [seed, setSeed] = React.useState(42107)
  const [locked, setLocked] = React.useState(false)
  const [rolls, setRolls] = React.useState(0)

  return (
    <div className="flex w-full max-w-sm min-w-0 flex-col gap-3">
      <SeedControl
        value={seed}
        locked={locked}
        onValueChange={(next) => { setSeed(next); setRolls((r) => r + 1) }}
        onLockedChange={setLocked}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => { setSeed(42107); setLocked(false) }}>
          Reset to 42107
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          SEED {seed} · CHANGES {rolls}
        </span>
      </div>
    </div>
  )
}

export { SeedControlExample }
export default SeedControlExample
