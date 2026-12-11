import * as React from "react"

import { TokenFlow } from "@kumi/ui/token-flow"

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

const OUTCOME_PHASES: number[][] = [
  [1_540_000, 402_000, 188_000, 128_000],
  [1_380_000, 486_000, 224_000, 170_000],
  [1_610_000, 358_000, 196_000, 93_000],
]

const OUTCOME_LABELS = ["Answers", "Tool calls", "Drafts", "Retries"]

export default function TokenFlowDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % OUTCOME_PHASES.length))
  const outcomeValues = OUTCOME_PHASES[stage] ?? OUTCOME_PHASES[0]

  return (
    <div {...loop.loopProps} className="w-full">
      <TokenFlow
        inputs={[
          { label: "Chat prompts", value: 1_240_000 },
          { label: "Uploaded files", value: 486_000 },
          { label: "Tool results", value: 318_000 },
          { label: "Memory recall", value: 214_000 },
        ]}
        models={[
          { label: "Mini", value: 920_000 },
          { label: "Standard", value: 860_000 },
          { label: "Pro", value: 478_000 },
        ]}
        outcomes={OUTCOME_LABELS.map((label, index) => ({
          label,
          value: outcomeValues[index] ?? 0,
        }))}
      />
    </div>
  )
}
