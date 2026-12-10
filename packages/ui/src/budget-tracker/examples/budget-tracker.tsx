import { useState } from "react"

import { Button } from "@kumi/ui/button"
import { BudgetTracker } from "@kumi/ui/budget-tracker"

export function BudgetTrackerExample() {
  const [spent, setSpent] = useState(640)
  return (
    <div className="grid w-full max-w-md gap-3">
      <BudgetTracker
        label="Agent spend · June"
        periodLabel="Team agents · monthly cap"
        spent={spent}
        limit={1000}
        elapsedPercent={62}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setSpent((v) => Math.max(0, v - 50))}
        >
          Remove $50
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setSpent((v) => Math.min(1200, v + 50))}
        >
          Add $50 spend
        </Button>
      </div>
    </div>
  )
}
