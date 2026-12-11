import * as React from "react"

import { VariantCard } from "@kumi/ui/variant-card"

const WEIGHT_STAGES = [30, 55, 80, 45] as const

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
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
    if (paused || handedOver || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduced, intervalMs])

  const handOver = () => setHandedOver(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": handedOver ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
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

function VariantCardExample() {
  const [selected, setSelected] = React.useState(false)
  const [weight, setWeight] = React.useState<number>(WEIGHT_STAGES[0])
  const [last, setLast] = React.useState("none")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % WEIGHT_STAGES.length
    const next = WEIGHT_STAGES[stageRef.current] ?? WEIGHT_STAGES[0]
    setWeight(next)
    setSelected(stageRef.current === WEIGHT_STAGES.length - 1)
    setLast(`weight=${next}%`)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <VariantCard
        name="Variant B"
        slot="B"
        description="Shorter headline, social proof first"
        weight={weight}
        metric="Conversion"
        metricValue="4.8%"
        tone="emerald"
        selected={selected}
        onSelect={(next) => {
          loop.handOver()
          setSelected(next)
          setLast(next ? "selected" : "deselected")
        }}
        onWeightChange={(next) => {
          loop.handOver()
          setWeight(next)
          setLast(`weight=${next}%`)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST CHANGE / {last.toUpperCase()}
      </p>
    </div>
  )
}

export { VariantCardExample }
export default VariantCardExample
