import * as React from "react"

import { RolloutBar } from "@kumi/ui/rollout-bar"

function RolloutBarExample() {
  const [value, setValue] = React.useState(25)
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <RolloutBar value={value} onValueChange={setValue} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        ROLLOUT / {value}%
      </p>
    </div>
  )
}

export { RolloutBarExample }
export default RolloutBarExample
