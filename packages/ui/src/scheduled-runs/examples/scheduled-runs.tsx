import * as React from "react"

import { ScheduledRuns } from "@kumi/ui/scheduled-runs"

const SESSIONS = [
  { day: "Mon", limit: 10, tasks: [{ id: "1", title: "Dependency audit", units: 4 }, { id: "2", title: "Schema lint", units: 3 }] },
  { day: "Tue", limit: 10, tasks: [{ id: "3", title: "Full backfill batch", units: 9, split: true }] },
  { day: "Wed", limit: 10, tasks: [{ id: "4", title: "Backfill part 2", units: 5, split: true }] },
  { day: "Thu", limit: 10, tasks: [{ id: "5", title: "Canary trace sweep", units: 6 }] },
  { day: "Fri", limit: 10, tasks: [{ id: "6", title: "Weekly release notes", units: 3 }] },
]

export default function ScheduledRunsDemo() {
  const [tick, setTick] = React.useState(0)
  const [auto, setAuto] = React.useState(true)
  const paused = React.useRef(false)

  React.useEffect(() => {
    if (!auto) return
    if (typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      if (!paused.current) setTick((value) => value + 1)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [auto])

  const boosted = tick % SESSIONS.length
  const sessions = SESSIONS.map((session, index) => ({
    ...session,
    tasks: session.tasks.map((task) => ({
      ...task,
      units: Math.min(session.limit, task.units + (index === boosted ? 1 : 0)),
    })),
  }))

  return (
    <div
      className="grid gap-3"
      onMouseEnter={() => {
        paused.current = true
      }}
      onMouseLeave={() => {
        paused.current = false
      }}
      onFocusCapture={() => {
        paused.current = true
      }}
      onBlurCapture={() => {
        paused.current = false
      }}
      onPointerDown={() => setAuto(false)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") setAuto(false)
      }}
    >
      <ScheduledRuns sessions={sessions} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LIVE / {sessions[boosted]?.day ?? "MON"} LOAD · {auto ? "AUTO" : "MANUAL"}
      </p>
    </div>
  )
}
