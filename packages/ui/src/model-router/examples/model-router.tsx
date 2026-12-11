import * as React from "react"

import { ModelRouter, type ModelRouterProfileId } from "@kumi/ui/model-router"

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

const PROFILES: ModelRouterProfileId[] = ["balanced", "cost", "quality"]

function ModelRouterExample() {
  const [profile, setProfile] = React.useState<ModelRouterProfileId>("balanced")
  const loop = useLivingLoop(() =>
    setProfile((current) => {
      const index = PROFILES.indexOf(current)
      return PROFILES[(index + 1) % PROFILES.length] ?? "balanced"
    }),
  )
  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <ModelRouter
        title="Gateway routing"
        profile={profile}
        onProfileChange={setProfile}
        models={[
          { name: "Mini", share: 0.48, price: "$0.15 / 1M" },
          { name: "Standard", share: 0.34, price: "$1.25 / 1M" },
          { name: "Pro", share: 0.18, price: "$3.75 / 1M" },
        ]}
      />
    </div>
  )
}

export { ModelRouterExample }
export default ModelRouterExample
