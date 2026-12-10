import * as React from "react"

import { EmptyState } from "@kumi/ui/empty-state"

const STAGES = [
  {
    title: "No runs yet",
    description: "Dispatch an agent task or connect a repository to start streaming live telemetry.",
    actionLabel: "New agent run",
    signal: "bg-rx-sky",
    word: "Queue empty",
    variant: "framed" as const,
  },
  {
    title: "1 run queued",
    description: "The planner is warming its context. Results stream in as soon as it starts.",
    actionLabel: "Queue another",
    signal: "bg-rx-amber",
    word: "Waiting",
    variant: "framed" as const,
  },
  {
    title: "All runs settled",
    description: "Every queued run finished. History keeps the full transcript of each one.",
    actionLabel: "Start a run",
    signal: "bg-rx-emerald",
    word: "Settled",
    variant: "bare" as const,
  },
]

/* Living preview: a calm deterministic loop through the empty-state's
   primary states. It pauses on hover/focus, hands over on the first
   interaction and stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, delay = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduced =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduced) return
    const id = window.setInterval(() => stepRef.current(), delay)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reduced, delay])

  return {
    takeOver: () => setHandedOver(true),
    props: {
      "data-autoplay": handedOver
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "running",
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
      onPointerDown: () => setHandedOver(true),
      onClick: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export default function EmptyStateDemo() {
  const [stage, setStage] = React.useState(0)
  const [dispatched, setDispatched] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage]

  return (
    <div {...loop.props} className="flex w-full min-w-0 flex-col items-center gap-2">
      <EmptyState
        variant={current.variant}
        title={current.title}
        description={current.description}
        actionLabel={current.actionLabel}
        onAction={() => {
          loop.takeOver()
          setDispatched((value) => value + 1)
        }}
      />
      <span
        aria-live="polite"
        className="flex items-center gap-2 font-dotmatrix text-xs text-muted-foreground uppercase"
      >
        <span aria-hidden className={`size-1.5 rounded-full ${current.signal}`} />
        {current.word} / dispatched {String(dispatched).padStart(2, "0")}
      </span>
    </div>
  )
}
