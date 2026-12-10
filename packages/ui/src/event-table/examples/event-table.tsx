import { useState } from "react"

import { EventTable, type StreamEvent } from "@kumi/ui/event-table"
import { cn } from "@kumi/utils"

const QUEUE: StreamEvent[] = [
  { id: "v4", time: "10:12:40", kind: "message", title: "Comment added on atlas-web", actor: "s.rana" },
  { id: "v5", time: "10:15:02", kind: "deploy", title: "Release v2.4.2 promoted", actor: "deploy-bot", detail: "8 services \u00b7 0 rollbacks" },
  { id: "v6", time: "10:18:37", kind: "deleted", title: "Legacy feature flag removed", actor: "m.osman" },
]

export function EventTableExample() {
  const [events, setEvents] = useState<StreamEvent[]>([
    { id: "v1", time: "09:58:11", kind: "created", title: "Project atlas-web created", actor: "jenit@aethlon.dev" },
    { id: "v2", time: "10:01:45", kind: "updated", title: "Budget updated to $12,400", actor: "s.rana", detail: "Q1 \u2192 Q2 plan" },
    { id: "v3", time: "10:07:29", kind: "system", title: "Nightly reconciliation finished", detail: "1,284 rows checked" },
  ])
  const next = QUEUE[events.length - 3]
  return (
    <div className="flex w-full max-w-full flex-col gap-3">
      <div>
        <button
          type="button"
          disabled={!next}
          onClick={() => next && setEvents((current) => [...current, next])}
          className={cn(
            "rounded-lg bg-primary px-3 py-1.5 text-sm font-normal text-primary-foreground transition-colors duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none",
          )}
        >
          {next ? "Append stream event" : "Stream complete"}
        </button>
      </div>
      <EventTable events={events} caption="atlas-web activity" />
    </div>
  )
}

export default EventTableExample
