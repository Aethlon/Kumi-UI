import * as React from "react"

import { ModelBenchmarkCard } from "@kumi/ui/model-benchmark-card"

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

const STAGES: { name: string; score: number; speed: string; cost: string }[][] = [
  [
    { name: "kumi-reasoner-2", score: 0.94, speed: "1.2S", cost: "$0.04" },
    { name: "kumi-fast-1", score: 0.88, speed: "0.4S", cost: "$0.01" },
    { name: "relay-mini", score: 0.81, speed: "0.2S", cost: "$0.003" },
  ],
  [
    { name: "kumi-reasoner-2", score: 0.9, speed: "1.2S", cost: "$0.04" },
    { name: "kumi-fast-1", score: 0.96, speed: "0.4S", cost: "$0.01" },
    { name: "relay-mini", score: 0.84, speed: "0.2S", cost: "$0.003" },
  ],
  [
    { name: "kumi-reasoner-2", score: 0.92, speed: "1.2S", cost: "$0.04" },
    { name: "kumi-fast-1", score: 0.89, speed: "0.4S", cost: "$0.01" },
    { name: "relay-mini", score: 0.93, speed: "0.2S", cost: "$0.003" },
  ],
]

function ModelBenchmarkCardExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  return (
    <div {...loop.loopProps} className="w-full max-w-md">
      <ModelBenchmarkCard models={STAGES[stage] ?? STAGES[0]} />
    </div>
  )
}

export { ModelBenchmarkCardExample }
export default ModelBenchmarkCardExample
