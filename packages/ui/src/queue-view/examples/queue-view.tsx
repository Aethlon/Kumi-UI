import * as React from "react"

import { Button } from "@kumi/ui/button"
import { QueueView, type QueueViewQueue } from "@kumi/ui/queue-view"

const INITIAL: QueueViewQueue[] = [
  { id: "emails", name: "emails", depth: 42, capacity: 100, throughputPerMin: 18, status: "running" },
  { id: "images", name: "images.resize", depth: 7, capacity: 50, throughputPerMin: 9, status: "running" },
  { id: "exports", name: "exports", depth: 96, capacity: 100, throughputPerMin: 2, status: "backlogged" },
]

export default function QueueViewExample() {
  const [queues, setQueues] = React.useState<QueueViewQueue[]>(INITIAL)

  const drain = (queueId: string) => {
    setQueues((prev) =>
      prev.map((queue) =>
        queue.id === queueId
          ? { ...queue, depth: Math.max(0, queue.depth - 5), status: queue.depth - 5 <= 0 ? "idle" : queue.status }
          : queue,
      ),
    )
  }

  const addJob = () => {
    setQueues((prev) =>
      prev.map((queue, index) =>
        index === 0 ? { ...queue, depth: queue.depth + 3, status: "running" as const } : queue,
      ),
    )
  }

  return (
    <div className="flex w-full max-w-xl flex-col items-start gap-3">
      <QueueView queues={queues} onDrain={drain} />
      <Button type="button" size="sm" variant="outline" onClick={addJob}>
        Add jobs to emails
      </Button>
    </div>
  )
}
