import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RunProgress } from "@kumi/ui/run-progress"

const PHASES = [
  { label: "Plan", state: "done" as const },
  { label: "Retrieve sources", state: "active" as const },
  { label: "Draft answer", state: "pending" as const },
  { label: "Verify citations", state: "pending" as const },
]

export default function RunProgressDemo() {
  const [value, setValue] = React.useState(35)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <RunProgress
        value={value}
        phase={value >= 100 ? "Complete" : "Retrieving sources"}
        stepsDone={Math.round((value / 100) * 12)}
        stepsTotal={12}
        etaLabel={value >= 100 ? "DONE" : "~2 MIN LEFT"}
        phases={PHASES}
      />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button size="sm" variant="secondary" disabled={value >= 100} onClick={() => setValue((v) => Math.min(100, v + 15))}>
          Advance 15%
        </Button>
        <Button size="sm" variant="ghost" disabled={value === 0} onClick={() => setValue(0)}>
          Reset
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          VALUE / {value}%
        </p>
      </div>
    </div>
  )
}
