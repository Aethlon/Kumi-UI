import * as React from "react"

import { RiskCard } from "@kumi/ui/risk-card"
import type { RiskCardLevel } from "@kumi/ui/risk-card"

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

const STAGES: { level: RiskCardLevel; acknowledged: boolean }[] = [
  { level: "high", acknowledged: false },
  { level: "high", acknowledged: true },
  { level: "critical", acknowledged: false },
]

export function RiskCardExample() {
  const stageRef = React.useRef(0)
  const [stage, setStage] = React.useState(0)
  const [ack, setAck] = React.useState(false)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setStage(stageRef.current)
    setAck(STAGES[stageRef.current].acknowledged)
  })
  const level = STAGES[stage % STAGES.length].level

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <RiskCard
        title="Single-region dependency"
        level={level}
        description="Checkout fails over to one region during peak traffic."
        mitigation="Add a second active region and rehearse failover monthly."
        likelihood={7}
        impact={9}
        acknowledged={ack}
        onAcknowledge={() => {
          loop.handOver()
          setAck(true)
        }}
      />
      <RiskCard title="Expired certificate" level="low" description="Internal tooling certificate renews automatically." likelihood={2} impact={4} />
    </div>
  )
}

export default RiskCardExample
