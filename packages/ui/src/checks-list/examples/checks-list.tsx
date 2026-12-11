import * as React from "react"

import { ChecksList, type CheckItem } from "@kumi/ui/checks-list"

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

const STAGES: CheckItem[][] = [
  [
    { id: "build", label: "Build", status: "success", durationLabel: "2m 03s", href: "#check-build" },
    { id: "unit", label: "Unit tests", status: "success", durationLabel: "1m 44s", href: "#check-unit" },
    { id: "lint", label: "Lint", status: "running", durationLabel: "0m 31s" },
    { id: "e2e", label: "E2E smoke", status: "pending" },
  ],
  [
    { id: "build", label: "Build", status: "success", durationLabel: "2m 03s", href: "#check-build" },
    { id: "unit", label: "Unit tests", status: "success", durationLabel: "1m 44s", href: "#check-unit" },
    { id: "lint", label: "Lint", status: "success", durationLabel: "0m 48s" },
    { id: "e2e", label: "E2E smoke", status: "running", durationLabel: "0m 12s" },
  ],
  [
    { id: "build", label: "Build", status: "success", durationLabel: "2m 03s", href: "#check-build" },
    { id: "unit", label: "Unit tests", status: "success", durationLabel: "1m 44s", href: "#check-unit" },
    { id: "lint", label: "Lint", status: "success", durationLabel: "0m 48s" },
    { id: "e2e", label: "E2E smoke", status: "success", durationLabel: "1m 02s" },
  ],
]

export function ChecksListExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-4">
      <ChecksList checks={STAGES[stage] ?? STAGES[0]} />
      <ChecksList title="Required checks" checks={[]} />
    </div>
  )
}

export default ChecksListExample
