import * as React from "react"

import { JobRow } from "@kumi/ui/job-row"
import type { JobRowStatus } from "@kumi/ui/job-row"

/* Deterministic status cycle for the living preview (starts at the failed
   state so the retry action is the representative static state too). */
const STATUSES: JobRowStatus[] = ["failed", "queued", "running", "success"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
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
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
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

function JobRowExample() {
  const [status, setStatus] = React.useState<JobRowStatus>("failed")
  const [last, setLast] = React.useState("none")
  const statusRef = React.useRef<JobRowStatus>("failed")

  const loop = useLivingLoop(() => {
    const index = STATUSES.indexOf(statusRef.current)
    const next = STATUSES[(index + 1) % STATUSES.length] as JobRowStatus
    statusRef.current = next
    setStatus(next)
    setLast(next === "queued" ? "retry queued" : next)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <JobRow
        name="Nightly warehouse import"
        jobId="#J-4821"
        status={status}
        duration="04:12"
        onRetry={() => {
          loop.handOver()
          statusRef.current = "queued"
          setStatus("queued")
          setLast("retry queued")
        }}
        onSelect={() => {
          loop.handOver()
          setLast("selected")
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST CHANGE / {last.toUpperCase()} · STATUS / {status.toUpperCase()}
      </p>
    </div>
  )
}

export { JobRowExample }
export default JobRowExample
