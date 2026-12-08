import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  AgentQueue,
  type AgentQueueJob,
  type AgentQueueWorker,
} from "@/components/ui/agent-queue"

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

  return (
    <div className="flex w-full max-w-3xl flex-col items-start gap-3">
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
