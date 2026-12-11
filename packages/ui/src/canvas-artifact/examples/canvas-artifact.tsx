import * as React from "react"

import { CanvasArtifact } from "@kumi/ui/canvas-artifact"

const VERSIONS = ["V1", "V2", "V3"] as const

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

export default function CanvasArtifactDemo() {
  const [index, setIndex] = React.useState(0)
  const version = VERSIONS[index % VERSIONS.length]
  const loop = useLivingLoop(() =>
    setIndex((current) => (current + 1) % VERSIONS.length),
  )

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 flex-col gap-2">
      <CanvasArtifact
        title="Launch flow sketch"
        version={version}
        height={240}
        fileName="launch-flow-sketch.png"
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SKETCH READY · {version} · DRAW, CLEAR OR DOWNLOAD TO TAKE OVER
      </p>
    </div>
  )
}
