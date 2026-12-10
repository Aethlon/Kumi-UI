import * as React from "react"
import { useReducedMotion } from "motion/react"

import { Button } from "@kumi/ui/button"
import {
  AgentQueue,
  type AgentQueueJob,
  type AgentQueueWorker,
} from "@kumi/ui/agent-queue"

const INITIAL_WORKERS: AgentQueueWorker[] = [
  { id: "atlas", name: "Atlas", busy: true, job: "Index workspace corpus", progress: 62 },
  { id: "scout", name: "Scout", busy: true, job: "Flaky checkout triage", progress: 34 },
  { id: "relay", name: "Relay" },
]

const INITIAL_QUEUE: AgentQueueJob[] = [
  { id: "1", label: "Nightly eval sweep", priority: "high" },
  { id: "2", label: "Purge 90-day telemetry", priority: "normal" },
  { id: "3", label: "Rebuild token theme", priority: "low" },
]

/* Calm autoplay: dispatches the next job, then lets worker progress climb,
   then resets. Pauses on hover/focus, hands over once the user dispatches.
   Reduced motion stays static. */
function useLivingDemo(tick: () => void, intervalMs = 2600) {
  const reduceMotion = useReducedMotion()
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  tickRef.current = tick

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver, intervalMs])

  return {
    "data-living": reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function AgentQueueDemo() {
  const [workers, setWorkers] = React.useState(INITIAL_WORKERS)
  const [queue, setQueue] = React.useState(INITIAL_QUEUE)

  function dispatchNext() {
    const workerIndex = workers.findIndex((worker) => !worker.busy)
    const next = queue[0]
    if (workerIndex < 0 || !next) return
    setWorkers((current) =>
      current.map((worker, index) =>
        index === workerIndex
          ? { ...worker, busy: true, job: next.label, progress: 0 }
          : worker,
      ),
    )
    setQueue((current) => current.slice(1))
  }

  const living = useLivingDemo(() => {
    const freeWorker = workers.findIndex((worker) => !worker.busy)
    if (queue.length > 0 && freeWorker >= 0) {
      dispatchNext()
      return
    }
    const allDrained = workers.every((worker) => !worker.busy || (worker.progress ?? 0) >= 100)
    if (allDrained) {
      setWorkers(INITIAL_WORKERS)
      setQueue(INITIAL_QUEUE)
      return
    }
    setWorkers((current) =>
      current.map((worker) =>
        worker.busy ? { ...worker, progress: Math.min(100, (worker.progress ?? 0) + 15) } : worker,
      ),
    )
  })

  return (
    <div {...living} className="flex w-full max-w-3xl flex-col items-start gap-3">
      <Button type="button" variant="secondary" size="sm" onClick={dispatchNext}>
        Dispatch next job
      </Button>
      <AgentQueue
        workers={workers}
        queue={queue}
        depthHistory={[2, 4, 3, 6, 5, 7, 4, 6, 5, 3]}
      />
    </div>
  )
}
