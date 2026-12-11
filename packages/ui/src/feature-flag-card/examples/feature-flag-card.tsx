import * as React from "react"

import { FeatureFlagCard } from "@kumi/ui/feature-flag-card"
import type { FeatureFlagEnvironment } from "@kumi/ui/feature-flag-card"

/* Deterministic environment cycle for the living preview. */
const PRESETS: FeatureFlagEnvironment[][] = [
  [
    { env: "production", enabled: true, rollout: 100 },
    { env: "staging", enabled: true, rollout: 100 },
    { env: "development", enabled: false },
  ],
  [
    { env: "production", enabled: true, rollout: 100 },
    { env: "staging", enabled: true, rollout: 100 },
    { env: "development", enabled: true, rollout: 25 },
  ],
  [
    { env: "production", enabled: true, rollout: 100 },
    { env: "staging", enabled: false },
    { env: "development", enabled: true, rollout: 25 },
  ],
]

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

function FeatureFlagCardExample() {
  const [last, setLast] = React.useState("none")
  const [presetIndex, setPresetIndex] = React.useState(0)

  const loop = useLivingLoop(() => {
    const next = PRESETS[(presetIndex + 1) % PRESETS.length] as FeatureFlagEnvironment[]
    setPresetIndex((current) => (current + 1) % PRESETS.length)
    const dev = next.find((entry) => entry.env === "development")
    setLast(`development=${dev?.enabled ? "on" : "off"}`)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <FeatureFlagCard
        environments={PRESETS[presetIndex]}
        onEnvironmentChange={(entry, enabled) => {
          loop.handOver()
          setLast(`${entry.env}=${enabled ? "on" : "off"}`)
        }}
        onEnabledChange={(enabled) => {
          loop.handOver()
          setLast(enabled ? "master=on" : "master=off")
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST CHANGE / {last.toUpperCase()}
      </p>
    </div>
  )
}

export { FeatureFlagCardExample }
export default FeatureFlagCardExample
