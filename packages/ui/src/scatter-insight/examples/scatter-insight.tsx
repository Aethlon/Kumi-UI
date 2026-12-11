import * as React from "react"

import { ScatterInsight, type ScatterInsightPoint } from "@kumi/ui/scatter-insight"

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

const BASE_POINTS: ScatterInsightPoint[] = [
  { id: "us-east-1", label: "us-east-1", x: 180, y: 0.4 },
  { id: "us-west-2", label: "us-west-2", x: 240, y: 0.6 },
  { id: "eu-central-1", label: "eu-central-1", x: 320, y: 0.9 },
  { id: "ap-south-1", label: "ap-south-1", x: 410, y: 1.3 },
  { id: "sa-east-1", label: "sa-east-1", x: 520, y: 1.8 },
  { id: "af-south-1", label: "af-south-1", x: 640, y: 2.4 },
  { id: "me-central-1", label: "me-central-1", x: 760, y: 2.9 },
  { id: "ap-northeast-1", label: "ap-northeast-1", x: 880, y: 3.5 },
]

const HIGHLIGHT_STAGES = ["af-south-1", "us-west-2", "ap-northeast-1"] as const

export function ScatterInsightExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % HIGHLIGHT_STAGES.length))
  const highlightedId = HIGHLIGHT_STAGES[stage % HIGHLIGHT_STAGES.length]
  const points = BASE_POINTS.map((point) => ({
    ...point,
    highlight: point.id === highlightedId,
  }))

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl gap-4">
      <ScatterInsight
        points={points}
        insight="Latency and errors climb together across regions — the highlighted region is the outlier to investigate first."
      />
      <ScatterInsight
        title="Queue depth vs wait"
        xLabel="QUEUE DEPTH"
        yLabel="WAIT (S)"
        xMax={1000}
        yMax={60}
        showTrendLine={false}
        points={[
          { id: "worker-a", label: "worker-a", x: 120, y: 4 },
          { id: "worker-b", label: "worker-b", x: 380, y: 11 },
          { id: "worker-c", label: "worker-c", x: 640, y: 25, highlight: true },
          { id: "worker-d", label: "worker-d", x: 900, y: 44 },
        ]}
      />
    </div>
  )
}

export default ScatterInsightExample
