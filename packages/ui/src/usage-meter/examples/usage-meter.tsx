import * as React from "react"

import { UsageMeter } from "@kumi/ui/usage-meter"

const DAILY = [42_000, 38_500, 51_200, 47_800, 63_400, 58_900, 71_300, 66_100, 74_800, 69_500, 78_200, 82_400, 79_600, 88_000]

/* Usage climbs a calm ladder: comfortable, near limit, then over limit. */
const STEPS = [
  {
    total: 640_000,
    segments: [
      { label: "Runs", tokens: 380_000, color: "var(--brand)" },
      { label: "Search", tokens: 150_000, color: "var(--rx-sky)" },
      { label: "Embeddings", tokens: 80_000, color: "var(--rx-violet)" },
      { label: "Other", tokens: 30_000, color: "var(--rx-amber)" },
    ],
    daily: DAILY,
  },
  {
    total: 882_000,
    segments: [
      { label: "Runs", tokens: 512_000, color: "var(--brand)" },
      { label: "Search", tokens: 214_000, color: "var(--rx-sky)" },
      { label: "Embeddings", tokens: 118_000, color: "var(--rx-violet)" },
      { label: "Other", tokens: 38_000, color: "var(--rx-amber)" },
    ],
    daily: [...DAILY.slice(0, -1), 94_000],
  },
  {
    total: 1_002_000,
    segments: [
      { label: "Runs", tokens: 590_000, color: "var(--brand)" },
      { label: "Search", tokens: 240_000, color: "var(--rx-sky)" },
      { label: "Embeddings", tokens: 126_000, color: "var(--rx-violet)" },
      { label: "Other", tokens: 46_000, color: "var(--rx-amber)" },
    ],
    daily: [...DAILY.slice(0, -1), 108_000],
  },
]

const LOOP_MS = 2600

/* Living demo loop: steps total usage every 2.6s so the bar fill, percent
   and near-limit warning all tween. Hover/focus pauses it, any pointer or
   keyboard interaction hands over for good, and reduced motion never
   starts it (the near-limit rung is representative). */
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
      onKeyDownCapture: () => setEngaged(true),
    },
  }
}

export default function UsageMeterDemo() {
  const [step, setStep] = React.useState(1)
  const { pauseProps } = useLivingLoop(() => {
    setStep((value) => (value + 1) % STEPS.length)
  })
  const current = STEPS[step]

  return (
    <div {...pauseProps}>
      <UsageMeter
        title="Kumi Growth plan"
        total={current.total}
        limit={1_000_000}
        segments={current.segments}
        daily={current.daily}
      />
    </div>
  )
}
