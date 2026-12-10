import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TimerCard } from "@kumi/ui/timer-card"

export default function TimerCardExample() {
  const [durationMs, setDurationMs] = React.useState(60_000)

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-3">
      <TimerCard key={durationMs} label="Focus timer" durationMs={durationMs} />
      <div className="flex gap-2">
        <Button
          type="button"
          size="sm"
          variant={durationMs === 30_000 ? "default" : "outline"}
          onClick={() => setDurationMs(30_000)}
        >
          30 sec
        </Button>
        <Button
          type="button"
          size="sm"
          variant={durationMs === 60_000 ? "default" : "outline"}
          onClick={() => setDurationMs(60_000)}
        >
          1 min
        </Button>
        <Button
          type="button"
          size="sm"
          variant={durationMs === 120_000 ? "default" : "outline"}
          onClick={() => setDurationMs(120_000)}
        >
          2 min
        </Button>
      </div>
    </div>
  )
}
