import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TaskDispatcher } from "@kumi/ui/task-dispatcher"

export default function TaskDispatcherExample() {
  const [depth, setDepth] = React.useState(4)
  const [capacity, setCapacity] = React.useState(3)
  const [paused, setPaused] = React.useState(false)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <TaskDispatcher
        queueDepth={depth}
        capacity={capacity}
        runningCount={2}
        paused={paused}
        onPausedChange={setPaused}
        onCapacityChange={setCapacity}
        onDispatch={() => setDepth((value) => Math.max(0, value - 1))}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p
          aria-live="polite"
          className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          Queue · {depth} waiting
        </p>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setDepth((value) => Math.min(12, value + 1))}
          className="min-h-9 sm:min-h-7"
        >
          Enqueue task
        </Button>
      </div>
    </div>
  )
}
