import * as React from "react"

import { PhaseBar } from "@kumi/ui/phase-bar"
import type { PhaseItem } from "@kumi/ui/phase-bar"

const LABELS = ["Discover", "Design", "Build", "Launch"] as const
const DETAILS: Record<(typeof LABELS)[number], string> = {
  Discover: "Research, interviews and scope sign-off.",
  Design: "Flows, hi-fi mockups and design review.",
  Build: "Implementation, QA passes and hardening.",
  Launch: "Rollout, announcement and launch review.",
}

function phasesFor(currentIndex: number, currentProgress: number): PhaseItem[] {
  return LABELS.map((label, index) => ({
    id: label.toLowerCase(),
    label,
    detail: DETAILS[label],
    status: index < currentIndex ? "complete" : index === currentIndex ? "current" : "upcoming",
    progress: index < currentIndex ? 100 : index === currentIndex ? currentProgress : 0,
  }))
}

/* Deterministic stage cycle the living loop walks through. */
const STAGES = [
  { index: 1, progress: 40 },
  { index: 1, progress: 70 },
  { index: 2, progress: 20 },
  { index: 2, progress: 80 },
  { index: 3, progress: 40 },
  { index: 3, progress: 100 },
] as const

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

function PhaseBarExample() {
  const [stage, setStage] = React.useState(0)
  const current = STAGES[stage % STAGES.length]
  const done = current.index >= LABELS.length - 1 && current.progress >= 100

  const loop = useLivingLoop(() => {
    setStage((value) => (value + 1) % STAGES.length)
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-2xl gap-3">
      <PhaseBar
        label="Redesign project"
        phases={phasesFor(current.index, current.progress)}
        onSelect={(_phase, index) => {
          loop.handOver()
          setStage(STAGES.findIndex((entry) => entry.index === index))
        }}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs text-muted-foreground tabular-nums"
      >
        {done ? "All phases complete" : `${LABELS[current.index]} at ${current.progress}%`}
      </p>
    </div>
  )
}

export { PhaseBarExample }
export default PhaseBarExample
