import * as React from "react"

import { Button } from "@kumi/ui/button"
import { CountdownCard } from "@kumi/ui/countdown-card"

const TWO_MINUTES = 2 * 60_000 + 35_000

export default function CountdownCardExample() {
  const [target, setTarget] = React.useState(() => Date.now() + TWO_MINUTES)

  return (
    <div className="flex w-full max-w-xl flex-col items-start gap-3">
      <CountdownCard
        key={target}
        label="Launch window"
        target={target}
        durationMs={TWO_MINUTES}
      />
      <Button
        type="button"
        size="sm"
        variant="outline"
        onClick={() => setTarget(Date.now() + TWO_MINUTES)}
      >
        New launch window
      </Button>
    </div>
  )
}
