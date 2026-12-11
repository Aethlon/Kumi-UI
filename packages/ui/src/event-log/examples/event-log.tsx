import * as React from "react"

import { EventLog } from "@kumi/ui/event-log"
import type { EventLogEntry } from "@kumi/ui/event-log"

const ENTRIES: EventLogEntry[] = [
  { id: "e1", time: "08:42:11", level: "info", source: "billing", message: "invoice.paid inv_1042 settled" },
  { id: "e2", time: "08:41:52", level: "error", source: "api", message: "POST /v1/webhooks returned 500" },
  { id: "e3", time: "08:41:03", level: "warning", source: "api", message: "p95 latency above 800ms budget" },
  { id: "e4", time: "08:40:27", level: "debug", source: "runtime", message: "queue depth 12, workers 4" },
  { id: "e5", time: "08:39:58", level: "info", source: "ci", message: "deploy kumi-web@1.4.2 finished" },
]

const COUNTS = [2, 4, 5]

export default function EventLogDemo() {
  const [step, setStep] = React.useState(0)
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
    const id = window.setInterval(() => setStep((value) => (value + 1) % COUNTS.length), 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  return (
    <div
      className="w-full max-w-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <EventLog title="api events" entries={ENTRIES.slice(0, COUNTS[step])} />
    </div>
  )
}
