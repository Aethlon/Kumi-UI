import * as React from "react"

import { ScheduleCard } from "@kumi/ui/schedule-card"

const STEPS = [
  { status: "scheduled" as const, lastRun: "08:00", nextRun: "09:00" },
  { status: "running" as const, lastRun: "09:00", nextRun: "09:00" },
  { status: "done" as const, lastRun: "09:00", nextRun: "Tomorrow 09:00" },
]

export default function ScheduleCardExample() {
  const [status, setStatus] = React.useState<(typeof STEPS)[number]["status"]>("scheduled")
  const [lastRun, setLastRun] = React.useState("08:00")
  const [nextRun, setNextRun] = React.useState("09:00")
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)
  const stepRef = React.useRef(0)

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
    const id = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % STEPS.length
      const step = STEPS[stepRef.current]
      setStatus(step.status)
      setLastRun(step.lastRun)
      setNextRun(step.nextRun)
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  const runNow = () => {
    setLastRun("09:00")
    setNextRun("Tomorrow 09:00")
    setStatus("done")
  }

  return (
    <div
      className="w-full max-w-md"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <ScheduleCard
        title="nightly-report"
        description="Warehouse export and email"
        nextRun={nextRun}
        lastRun={lastRun}
        frequency="Daily · 09:00 UTC"
        status={status}
        entries={[
          { id: "export", label: "export-warehouse", time: "09:00" },
          { id: "email", label: "email-digest", time: "09:15" },
        ]}
        onRunNow={runNow}
      />
    </div>
  )
}
