import * as React from "react"

import { Button } from "@kumi/ui/button"
import { WorkerView, type WorkerViewWorker } from "@kumi/ui/worker-view"

const INITIAL: WorkerViewWorker[] = [
  { id: "w-1", name: "worker-1", role: "emails", status: "busy", load: 64, tasks: 3 },
  { id: "w-2", name: "worker-2", role: "images", status: "online", load: 22, tasks: 1 },
  { id: "w-3", name: "worker-3", role: "exports", status: "offline", load: 0, tasks: 0 },
]

export default function WorkerViewExample() {
  const [workers, setWorkers] = React.useState<WorkerViewWorker[]>(INITIAL)

  const assign = () => {
    setWorkers((prev) =>
      prev.map((worker, index) =>
        index === 1
          ? { ...worker, status: "busy" as const, load: Math.min(100, worker.load + 18), tasks: (worker.tasks ?? 0) + 1 }
          : worker,
      ),
    )
  }

  const complete = () => {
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
    <div className="flex w-full max-w-xl flex-col items-start gap-3">
      <WorkerView workers={workers} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="outline" onClick={assign}>
          Assign task to worker-2
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={complete}>
          Complete a worker-1 task
        </Button>
      </div>
    </div>
  )
}
