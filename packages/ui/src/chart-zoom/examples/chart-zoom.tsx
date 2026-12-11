import * as React from "react"

import { ChartZoom } from "@kumi/ui/chart-zoom"

const DATA = [3, 6, 4, 8, 5, 9, 7, 11, 8, 12, 9, 10, 13, 11, 14, 10, 12, 15, 11, 13]
const ZOOM_STEPS = [1, 2, 3, 1.5] as const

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

export default function ChartZoomDemo() {
  const [zoom, setZoom] = React.useState<number>(1)
  const loop = useLivingLoop(() => {
    setZoom((current) => {
      const at = ZOOM_STEPS.indexOf(current as (typeof ZOOM_STEPS)[number])
      return ZOOM_STEPS[(at + 1) % ZOOM_STEPS.length] ?? 1
    })
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <ChartZoom
        data={DATA}
        label="Requests per minute"
        zoom={zoom}
        onZoomChange={(next) => {
          loop.handOver()
          setZoom(next)
        }}
      />
      <p
        key={zoom}
        aria-live="polite"
        className="s02-pop-in font-dotmatrix text-xs text-muted-foreground tabular-nums motion-reduce:animate-none"
      >
        {`ZOOM ${zoom.toFixed(1)}× · ${Math.ceil(DATA.length / zoom)} BARS VISIBLE`}
      </p>
    </div>
  )
}
