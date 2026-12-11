import * as React from "react"

import { SlideArtifact } from "@kumi/ui/slide-artifact"

/* Living preview: deterministic 2.6s autoplay of the primary state change.
   Pauses on hover/focus, hands over permanently on first interaction,
   static under prefers-reduced-motion. Timers cleaned up on unmount. */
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

const SLIDES = [
  { title: "The grid at a glance", body: "128 relays live across three regions this week." },
  { title: "What agents need next", body: "Shared memory so runs can pick up where they left off." },
  { title: "Rollout", body: "Open the fleet to the first workspace cohort on Friday." },
]

export default function SlideArtifactDemo() {
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(() => setIndex((value) => (value + 1) % SLIDES.length))

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <SlideArtifact
        title="Grid launch brief"
        slides={SLIDES}
        activeIndex={index}
        onActiveIndexChange={setIndex}
      />
    </div>
  )
}
