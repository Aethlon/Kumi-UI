import * as React from "react"

import { AnomalyCard, type AnomalyTone } from "@kumi/ui/anomaly-card"

/* Living preview: cycles info -> warning -> critical scenarios on a 2.6s
   loop, resetting acknowledgement each step. Pauses on hover/focus, hands
   over permanently on the first interaction, and stays static under
   prefers-reduced-motion. */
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

const SCENARIOS: {
  tone: AnomalyTone
  title: string
  observed: string
  expected: string
  deviationPercent: number
  data: number[]
}[] = [
  {
    tone: "info",
    title: "Morning peak arrived 12 minutes early",
    observed: "09:48",
    expected: "10:00",
    deviationPercent: -2.1,
    data: [40, 44, 41, 47, 45, 49, 46, 48],
  },
  {
    tone: "warning",
    title: "Checkout latency above baseline",
    observed: "486 ms",
    expected: "352 ms",
    deviationPercent: 38.2,
    data: [300, 315, 340, 330, 365, 410, 445, 486],
  },
  {
    tone: "critical",
    title: "Error rate spiked on payments",
    observed: "4.9%",
    expected: "0.8%",
    deviationPercent: 512.5,
    data: [0.7, 0.8, 0.9, 1.4, 2.6, 3.8, 4.4, 4.9],
  },
]

export default function AnomalyCardDemo() {
  const [index, setIndex] = React.useState(1)
  const [acknowledged, setAcknowledged] = React.useState(false)
  const loop = useLivingLoop(() => {
    setIndex((value) => (value + 1) % SCENARIOS.length)
    setAcknowledged(false)
  })
  const scenario = SCENARIOS[index]

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <AnomalyCard
        title={scenario.title}
        description="The observed series diverged from the expected band; review before the next run."
        tone={scenario.tone}
        metricLabel="Observed"
        observed={scenario.observed}
        expected={scenario.expected}
        deviationPercent={scenario.deviationPercent}
        data={scenario.data}
        time="08:42"
        acknowledged={acknowledged}
        onAcknowledge={() => {
          loop.handOver()
          setAcknowledged((v) => !v)
        }}
      />
      <p className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
        {scenario.tone} · {scenario.deviationPercent}% · {acknowledged ? "ack" : "open"}
      </p>
    </div>
  )
}
