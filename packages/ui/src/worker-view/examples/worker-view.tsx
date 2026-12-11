import * as React from "react"

import { Button } from "@kumi/ui/button"
import { WorkerView, type WorkerViewWorker } from "@kumi/ui/worker-view"

const INITIAL: WorkerViewWorker[] = [
  { id: "w-1", name: "worker-1", role: "emails", status: "busy", load: 64, tasks: 3 },
  { id: "w-2", name: "worker-2", role: "images", status: "online", load: 22, tasks: 1 },
  { id: "w-3", name: "worker-3", role: "exports", status: "offline", load: 0, tasks: 0 },
]

/* Deterministic fleet snapshots the living loop cycles through. */
const STAGES: WorkerViewWorker[][] = [
  INITIAL,
  [
    { id: "w-1", name: "worker-1", role: "emails", status: "busy", load: 64, tasks: 3 },
    { id: "w-2", name: "worker-2", role: "images", status: "busy", load: 40, tasks: 2 },
    { id: "w-3", name: "worker-3", role: "exports", status: "offline", load: 0, tasks: 0 },
  ],
  [
    { id: "w-1", name: "worker-1", role: "emails", status: "busy", load: 44, tasks: 2 },
    { id: "w-2", name: "worker-2", role: "images", status: "busy", load: 40, tasks: 2 },
    { id: "w-3", name: "worker-3", role: "exports", status: "online", load: 12, tasks: 1 },
  ],
  [
    { id: "w-1", name: "worker-1", role: "emails", status: "idle", load: 8, tasks: 0 },
    { id: "w-2", name: "worker-2", role: "images", status: "online", load: 18, tasks: 1 },
    { id: "w-3", name: "worker-3", role: "exports", status: "online", load: 12, tasks: 1 },
  ],
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduced, intervalMs])

  const handOver = () => setHandedOver(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": handedOver ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function WorkerViewExample() {
  const [workers, setWorkers] = React.useState<WorkerViewWorker[]>(INITIAL)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setWorkers(STAGES[stageRef.current] ?? INITIAL)
  })

  const assign = () => {
    loop.handOver()
    setWorkers((prev) =>
      prev.map((worker, index) =>
        index === 1
          ? { ...worker, status: "busy" as const, load: Math.min(100, worker.load + 18), tasks: (worker.tasks ?? 0) + 1 }
          : worker,
      ),
    )
  }

  const complete = () => {
    loop.handOver()
    setWorkers((prev) =>
      prev.map((worker, index) =>
        index === 0
          ? {
              ...worker,
              load: Math.max(0, worker.load - 20),
              tasks: Math.max(0, (worker.tasks ?? 0) - 1),
              status: worker.load - 20 <= 0 ? ("idle" as const) : worker.status,
            }
          : worker,
      ),
    )
  }

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col items-start gap-3">
      <WorkerView workers={workers} />
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={assign}
          className="min-h-11 transition-[transform,background-color,color] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-9"
        >
          Assign task to worker-2
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={complete}
          className="min-h-11 transition-[transform,background-color,color] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-9"
        >
          Complete a worker-1 task
        </Button>
      </div>
    </div>
  )
}
