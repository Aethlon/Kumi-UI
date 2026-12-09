import * as React from "react"

import { SeedControl } from "@kumi/ui/seed-control"
import { Button } from "@kumi/ui/button"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  locked: boolean
  disabled: boolean
}

function SeedControlExample() {
  const v = useDemoValues<Values>("seed-control")
  const [seed, setSeed] = React.useState(42107)
  const [locked, setLocked] = React.useState(v.locked)
  const [rolls, setRolls] = React.useState(0)

  React.useEffect(() => setLocked(v.locked), [v.locked])

  return (
    <div className="flex w-full max-w-sm min-w-0 flex-col gap-3">
      <SeedControl
        value={seed}
        locked={locked}
        disabled={v.disabled}
        onValueChange={(next) => { setSeed(next); setRolls((r) => r + 1) }}
        onLockedChange={setLocked}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="secondary" disabled={v.disabled} onClick={() => { setSeed(42107); setLocked(false) }}>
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
