import * as React from "react"

import { ScriptCard, type ScriptCardStatus } from "@kumi/ui/script-card"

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

const ORDER: ScriptCardStatus[] = ["draft", "review", "ready", "shooting"]

export default function ScriptCardDemo() {
  const [status, setStatus] = React.useState<ScriptCardStatus>("review")

  function advance() {
    setStatus((current) => ORDER[(ORDER.indexOf(current) + 1) % ORDER.length])
  }

  const loop = useLivingLoop(advance)

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <ScriptCard
        sceneHeading="INT. HARBOUR KIOSK — DAWN"
        status={status}
        runtime="02:40"
        shotCount={6}
        actionLabel="Advance status"
        onAction={advance}
        lines={[
          { speaker: "MARA", line: "You kept the light on. For me?" },
          {
            speaker: "ELIAS",
            direction: "quietly",
            line: "Somebody has to watch the boats come in.",
          },
          { speaker: "MARA", line: "Then watch this one leave." },
        ]}
      />
    </div>
  )
}
