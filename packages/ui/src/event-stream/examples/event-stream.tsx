import * as React from "react"

import { EventStream, type StreamEvent } from "@kumi/ui/event-stream"
import { Button } from "@kumi/ui/button"

const SAMPLES: StreamEvent[] = [
  { id: "s1", title: "invoice.paid", time: "08:42", kind: "event", source: "billing" },
  { id: "s2", title: "Deploy finished", time: "08:43", kind: "success", source: "ci" },
  { id: "s3", title: "Latency above budget", time: "08:44", kind: "warning", source: "api" },
  { id: "s4", title: "Worker restarted", time: "08:45", kind: "info", source: "runtime" },
]

export default function EventStreamDemo() {
  const [events, setEvents] = React.useState<StreamEvent[]>(SAMPLES.slice(0, 2))
  const [count, setCount] = React.useState(2)

  function emit() {
    const next = SAMPLES[count % SAMPLES.length] as StreamEvent
    setEvents((prev) => [...prev, { ...next, id: `${next.id}-${count}` }])
    setCount((value) => value + 1)
  }

  return (
    <div className="flex w-full max-w-xl flex-col items-start gap-3">
      <Button variant="secondary" size="sm" onClick={emit}>
        Emit event
      </Button>
      <EventStream events={events} onClear={() => setEvents([])} title="Production events" />
    </div>
  )
}
