import * as React from "react"

import { CanvasFrame } from "@kumi/ui/canvas-frame"
import { useDemoValues } from "@kumi/ui/playground"

const ZOOMS = [100, 125, 150, 125] as const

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
  const handedOver = engaged

  return {
    handOver,
    handedOver,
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

export default function CanvasFrameDemo() {
  const v = useDemoValues<{ aspect: "16/9" | "4/3" | "1/1" | "9/16"; disabled: boolean }>("canvas-frame")
  const [guides, setGuides] = React.useState(true)
  const [zoom, setZoom] = React.useState<number>(100)
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % ZOOMS.length
    setZoom(ZOOMS[indexRef.current] ?? 100)
  })

  /* A playground change is a user interaction too: hand over so the loop
     never overrides the Customize dock below the stage. */
  const seenAspect = React.useRef(v.aspect)
  React.useEffect(() => {
    if (seenAspect.current !== v.aspect) {
      seenAspect.current = v.aspect
      loop.handOver()
    }
  }, [v.aspect, loop])

  return (
    <div {...loop.loopProps} className="grid w-full min-w-0 gap-3">
      <CanvasFrame
        title="Frame 01 · Harbour dawn"
        aspect={v.aspect}
        guides={guides}
        zoom={zoom}
        disabled={v.disabled}
        onGuidesChange={(next) => {
          loop.handOver()
          setGuides(next)
        }}
        onZoomChange={(next) => {
          loop.handOver()
          setZoom(next)
        }}
      >
        <div className="flex flex-col items-center gap-2 px-4 text-center">
          <span aria-hidden="true" className="size-10 rounded-full bg-rx-amber/70" />
          <span className="font-dotmatrix text-xs text-muted-foreground">SCENE 01</span>
          <span className="text-sm font-normal text-foreground">
            Harbour dawn · key frame
          </span>
        </div>
      </CanvasFrame>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {v.aspect} · GUIDES {guides ? "ON" : "OFF"} · {zoom}%
      </p>
    </div>
  )
}
