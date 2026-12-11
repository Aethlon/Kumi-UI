import * as React from "react"

import { NextSteps, type NextStep } from "@kumi/ui/next-steps"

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
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const STEPS: NextStep[] = [
  {
    id: "owner",
    label: "Assign an owner",
    detail: "One name, not a team alias.",
    meta: "Mina · today",
  },
  {
    id: "note",
    label: "Draft the rollout note",
    detail: "What changes, who is affected, how to roll back.",
  },
  {
    id: "flag",
    label: "Ship behind the feature flag",
    meta: "Fri · 10:00",
  },
  {
    id: "review",
    label: "Review metrics after 24h",
    detail: "Compare against the baseline captured Monday.",
    meta: "Mon · 09:00",
  },
]

const STAGES: string[][] = [
  [],
  ["owner"],
  ["owner", "note"],
  ["owner", "note", "flag"],
  ["owner", "note", "flag", "review"],
]

export default function NextStepsExample() {
  const [completed, setCompleted] = React.useState<string[]>([])
  const loop = useLivingLoop(() =>
    setCompleted((current) => {
      const index = STAGES.findIndex(
        (stage) =>
          stage.length === current.length &&
          stage.every((id) => current.includes(id)),
      )
      return STAGES[(index + 1) % STAGES.length] ?? []
    }),
  )

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <NextSteps
        title="Next steps"
        subtitle="From the launch review — tick steps off as they land."
        steps={STEPS}
        completedIds={completed}
        onToggle={(_step, _done, ids) => setCompleted(ids)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {completed.length} of {STEPS.length} complete
      </p>
    </div>
  )
}
