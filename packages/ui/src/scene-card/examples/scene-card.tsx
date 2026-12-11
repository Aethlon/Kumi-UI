import * as React from "react"

import { SceneCard, type SceneCardStatus } from "@kumi/ui/scene-card"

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

export default function SceneCardDemo() {
  const [progress, setProgress] = React.useState(25)

  function advance() {
    setProgress((current) => (current >= 100 ? 25 : current + 25))
  }

  const loop = useLivingLoop(advance)
  const status: SceneCardStatus =
    progress >= 100 ? "complete" : progress > 0 ? "in-progress" : "planned"

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <SceneCard
        location="INT. HARBOUR KIOSK"
        timeLabel="08:42 — MORNING"
        sceneLabel="SCENE 04"
        timeOfDay="dawn"
        description="Mara collects the sealed letter before the ferry leaves; Elias keeps the kiosk lamp burning as the harbour wakes."
        characters={[
          { name: "Mara Vane", initials: "MV" },
          { name: "Elias Ro", initials: "ER" },
          { name: "Porter June", initials: "PJ" },
          { name: "Ferry captain", initials: "FC" },
        ]}
        status={status}
        progress={progress}
        actionLabel={progress >= 100 ? "Scene complete" : "Advance scene"}
        onAction={advance}
      />
    </div>
  )
}
