import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TaskDispatcher } from "@kumi/ui/task-dispatcher"

/* Living demo: one calm state change every 2.6s, paused on hover/focus and
   handed over for good once the user interacts. Off under reduced motion. */
function useLivingDemo(tick: () => void, delay = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  React.useEffect(() => {
    if (reduced || paused || handedOver) return
    const timer = window.setInterval(() => tickRef.current(), delay)
    return () => window.clearInterval(timer)
  }, [delay, handedOver, paused, reduced])
  return {
    status: handedOver ? "handed-over" : reduced ? "reduced" : paused ? "paused" : "on",
    handOver: () => setHandedOver(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function TaskDispatcherExample() {
  const [depth, setDepth] = React.useState(4)
  const [capacity, setCapacity] = React.useState(3)
  const [paused, setPaused] = React.useState(false)

  const living = useLivingDemo(() =>
    setDepth((value) => (value === 0 ? 4 : value - 1)),
  )

  return (
    <div
      data-autoplay={living.status}
      onPointerDownCapture={living.handOver}
      {...living.pauseProps}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <TaskDispatcher
        queueDepth={depth}
        capacity={capacity}
        runningCount={2}
        paused={paused}
        onPausedChange={(next) => {
          living.handOver()
          setPaused(next)
        }}
        onCapacityChange={(next) => {
          living.handOver()
          setCapacity(next)
        }}
        onDispatch={() => {
          living.handOver()
          setDepth((value) => Math.max(0, value - 1))
        }}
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
          onClick={() => {
            living.handOver()
            setDepth((value) => Math.min(12, value + 1))
          }}
          className="min-h-11 sm:min-h-7"
        >
          Enqueue task
        </Button>
      </div>
    </div>
  )
}
