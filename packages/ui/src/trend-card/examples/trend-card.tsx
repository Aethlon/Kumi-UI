import * as React from "react"

import { TrendCard, type TrendDirection } from "@kumi/ui/trend-card"

const SCENARIOS: {
  direction: TrendDirection
  value: string
  deltaPercent: number
  data: number[]
}[] = [
  {
    direction: "up",
    value: "1,284",
    deltaPercent: 12.4,
    data: [900, 960, 1010, 1080, 1140, 1190, 1240, 1284],
  },
  {
    direction: "down",
    value: "842",
    deltaPercent: -6.8,
    data: [980, 950, 965, 920, 905, 880, 860, 842],
  },
  {
    direction: "flat",
    value: "517",
    deltaPercent: 0.3,
    data: [510, 518, 512, 520, 515, 519, 514, 517],
  },
]

const LOOP_MS = 2600

/* Living demo loop: cycles direction, delta and sparkline every 2.6s.
   Hover/focus pauses it, any user interaction hands over for good, and
   reduced motion never starts it (the rising scenario is representative). */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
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
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDownCapture: () => setEngaged(true),
    },
  }
}

export default function TrendCardDemo() {
  const [index, setIndex] = React.useState(0)
  const { pauseProps } = useLivingLoop(() => {
    setIndex((value) => (value + 1) % SCENARIOS.length)
  })
  const scenario = SCENARIOS[index]

  return (
    <div className="grid w-full max-w-md gap-3" {...pauseProps}>
      <TrendCard
        label="Active trials"
        value={scenario.value}
        unit="accounts"
        direction={scenario.direction}
        deltaPercent={scenario.deltaPercent}
        deltaLabel="vs last week"
        period="7D"
        data={scenario.data}
        time="08:42"
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase tabular-nums">
        {scenario.direction} · {scenario.deltaPercent}%
      </p>
    </div>
  )
}
