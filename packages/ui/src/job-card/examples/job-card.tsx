import * as React from "react"

import { JobCard } from "@kumi/ui/job-card"
import type { JobCardStatus } from "@kumi/ui/job-card"

/* Deterministic progress cycle for the living preview. */
const STEPS: { status: JobCardStatus; progress: number; detail: string }[] = [
  { status: "running", progress: 38, detail: "Loading 11,300 of 29,400 rows" },
  { status: "running", progress: 67, detail: "Loading 19,700 of 29,400 rows" },
  { status: "running", progress: 92, detail: "Loading 27,050 of 29,400 rows" },
  { status: "success", progress: 100, detail: "Imported 29,400 rows" },
]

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

function JobCardExample() {
  const [step, setStep] = React.useState(0)
  const [override, setOverride] = React.useState<JobCardStatus | null>(null)
  const [last, setLast] = React.useState("running")
  const stepRef = React.useRef(0)
  const current = STEPS[step] as (typeof STEPS)[number]
  const status = override ?? current.status

  const loop = useLivingLoop(() => {
    stepRef.current = (stepRef.current + 1) % STEPS.length
    setStep(stepRef.current)
    setOverride(null)
    setLast((STEPS[stepRef.current] as (typeof STEPS)[number]).status)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <JobCard
        status={status}
        progress={current.progress}
        detail={
          status === "cancelled"
            ? "Cancelled by operator"
            : status === "queued"
              ? "Queued for retry"
              : current.detail
        }
        onCancel={() => {
          loop.handOver()
          setOverride("cancelled")
          setLast("cancelled")
        }}
        onRetry={() => {
          loop.handOver()
          setOverride("queued")
          setLast("retry queued")
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST CHANGE / {last.toUpperCase()}
      </p>
    </div>
  )
}

export { JobCardExample }
export default JobCardExample
