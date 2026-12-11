import * as React from "react"

import { StageTracker } from "@kumi/ui/stage-tracker"
import type { StageTrackerStage } from "@kumi/ui/stage-tracker"

const STAGES: StageTrackerStage[] = [
  { id: "queued", label: "Queued", meta: "08:31", detail: "Run #4821 entered the queue" },
  { id: "build", label: "Build", meta: "08:38", detail: "Image built in 2m 14s" },
  { id: "test", label: "Test", meta: "08:42", detail: "312 passed, 0 failed" },
  { id: "deploy", label: "Deploy", meta: "RUNNING", detail: "Rolling out to production" },
  { id: "verify", label: "Verify", meta: "PENDING", detail: "Health checks after deploy" },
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

function StageTrackerExample() {
  const [selected, setSelected] = React.useState("none")
  const [currentIndex, setCurrentIndex] = React.useState(3)
  const [selectedId, setSelectedId] = React.useState<string | undefined>(STAGES[3].id)
  const currentRef = React.useRef(3)
  const loop = useLivingLoop(() => {
    currentRef.current = (currentRef.current + 1) % STAGES.length
    setCurrentIndex(currentRef.current)
    setSelectedId(STAGES[currentRef.current].id)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-lg flex-col gap-3">
      <StageTracker
        stages={STAGES}
        currentIndex={currentIndex}
        selectedId={selectedId}
        onSelectStage={(stage) => {
          loop.handOver()
          setSelectedId(stage.id)
          setSelected(stage.id)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED STAGE / {selected.toUpperCase()}
      </p>
    </div>
  )
}

export { StageTrackerExample }
export default StageTrackerExample
