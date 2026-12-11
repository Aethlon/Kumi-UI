import * as React from "react"

import { Marker, MarkerContent, MarkerIcon } from "@kumi/ui/marker"
import { Spinner } from "@kumi/ui/spinner"
import { CheckIcon } from "@kumi/icons"
import { useDemoValues } from "@kumi/ui/playground"

type MarkerValues = { variant: "default" | "separator" | "border" }

const PHASES = [
  { text: "Run completed in 2.4s", done: true },
  { text: "Synthesizing response", done: false },
] as const

/* Living preview: alternates the marker's working/done state every 2.6s
   (playground variant still applies). Pauses on hover/focus, hands over
   permanently on first interaction, static under reduced motion. */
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

export default function MarkerDemo() {
  const v = useDemoValues<MarkerValues>("marker")
  const [phase, setPhase] = React.useState(0)
  const loop = useLivingLoop(() => setPhase((current) => (current + 1) % PHASES.length))
  const current = PHASES[phase]

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-4">
      <Marker variant={v.variant}>
        {v.variant === "separator" ? null : (
          <MarkerIcon>
            {v.variant === "border" || !current.done ? <Spinner className="size-3.5" /> : <CheckIcon />}
          </MarkerIcon>
        )}
        <MarkerContent
          className={
            v.variant === "separator" ? "font-dotmatrix text-xs" : undefined
          }
        >
          {v.variant === "separator"
            ? "08:41:32 / ROUND 01"
            : v.variant === "border"
              ? "Synthesizing response"
              : current.text}
        </MarkerContent>
      </Marker>
    </div>
  )
}
