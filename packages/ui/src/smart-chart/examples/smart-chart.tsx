import * as React from "react"

import { SmartChart } from "@kumi/ui/smart-chart"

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

const STAGES = [
  {
    description: "Last seven days",
    data: [
      { label: "Mon", value: 1240 },
      { label: "Tue", value: 1085 },
      { label: "Wed", value: 1420 },
      { label: "Thu", value: 1310 },
      { label: "Fri", value: 1680 },
      { label: "Sat", value: 640 },
      { label: "Sun", value: 720 },
    ],
  },
  {
    description: "Previous seven days",
    data: [
      { label: "Mon", value: 1010 },
      { label: "Tue", value: 1120 },
      { label: "Wed", value: 1290 },
      { label: "Thu", value: 1205 },
      { label: "Fri", value: 1490 },
      { label: "Sat", value: 580 },
      { label: "Sun", value: 665 },
    ],
  },
] as const

export default function SmartChartDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage]

  return (
    <div {...loop.loopProps} className="w-full max-w-lg">
      <SmartChart
        title="Workspace visits"
        description={current.description}
        unit=" visits"
        insight="Friday is the peak day, but Monday grew 18% week over week · the new onboarding flow is pulling morning traffic forward."
        confidence={0.79}
        data={[...current.data]}
        onBarSelect={() => loop.handOver()}
      />
    </div>
  )
}
