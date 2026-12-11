import * as React from "react"
import {
  ChartLineIcon as ChartLine,
  ZapIcon as Lightning,
  ShieldCheckIcon as ShieldCheck,
  LayersIcon as Stack,
} from "@kumi/icons"

import { FeatureBlock, type FeatureBlockItem } from "@kumi/ui/feature-block"

const FEATURES: readonly FeatureBlockItem[] = [
  {
    id: "streaming",
    icon: <Lightning size={20} weight="light" aria-hidden />,
    title: "Streaming-ready",
    description: "Runs stream in real time with no polling delay.",
  },
  {
    id: "guarded",
    icon: <ShieldCheck size={20} weight="light" aria-hidden />,
    title: "Guarded by default",
    description: "Every run passes approval gates before it ships.",
  },
  {
    id: "composed",
    icon: <Stack size={20} weight="light" aria-hidden />,
    title: "Composed from primitives",
    description: "Matte surfaces and hairline rings, token-driven throughout.",
  },
  {
    id: "telemetry",
    icon: <ChartLine size={20} weight="light" aria-hidden />,
    title: "Telemetry you can read",
    description: "Counts, costs, and traces surface beside the work.",
  },
]

const COLUMN_CYCLE = ["3", "4", "2"] as const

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

export function FeatureBlockExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => value + 1))
  const columns = COLUMN_CYCLE[stage % COLUMN_CYCLE.length]

  return (
    <div {...loop.loopProps} className="flex w-full flex-col gap-4">
      <p className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">
        {columns} columns
      </p>
      <FeatureBlock
        eyebrow="Why Kumi"
        title="Built for agentic work"
        description="Everything a run needs — streaming, gates, primitives, and telemetry — in one quiet section."
        features={FEATURES}
        columns={columns}
      />
    </div>
  )
}

export function FeatureBlockEmptyExample() {
  return (
    <FeatureBlock
      eyebrow="Why Kumi"
      title="No features yet"
      description="Pass an empty features list and the grid is omitted while the heading stays."
      features={[]}
    />
  )
}

export default FeatureBlockExample
