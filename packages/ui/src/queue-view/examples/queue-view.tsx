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
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    let step = 0
    const id = window.setInterval(() => {
      setQueues((prev) => {
        if (prev.every((queue) => queue.depth <= 0)) return INITIAL
        const target = prev[step % prev.length]
        step += 1
        return prev.map((queue) =>
          queue.id === target.id
            ? {
                ...queue,
                depth: Math.max(0, queue.depth - 5),
                status: queue.depth - 5 <= 0 ? ("idle" as const) : queue.status,
              }
            : queue,
        )
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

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
    <div
      className="flex w-full max-w-xl flex-col items-start gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <QueueView queues={queues} onDrain={drain} />
      <Button type="button" size="sm" variant="outline" className="min-h-11" onClick={addJob}>
        Add jobs to emails
      </Button>
    </div>
  )
}
