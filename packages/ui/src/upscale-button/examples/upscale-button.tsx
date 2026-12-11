import * as React from "react"

import { UpscaleButton } from "@kumi/ui/upscale-button"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  sourceSize: "512" | "1024" | "2048"
  disabled: boolean
}

const SOURCES = [1024, 512, 2048] as const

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
    engaged,
    handOver,
    loopProps: {
      "data-autoplay": engaged
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "on",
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

function UpscaleButtonExample() {
  const v = useDemoValues<Values>("upscale-button")
  const [last, setLast] = React.useState("")
  const [sourceIndex, setSourceIndex] = React.useState(0)
  const [frozenSource, setFrozenSource] = React.useState<number | null>(null)
  const loop = useLivingLoop(() =>
    setSourceIndex((current) => (current + 1) % SOURCES.length),
  )
  const cycleSource = SOURCES[sourceIndex % SOURCES.length] ?? 1024
  const playgroundSource = Number(v.sourceSize || "1024")
  const source = frozenSource ?? cycleSource

  /* Once the visitor has taken over, the Customize source size below the
     stage drives the button again. */
  React.useEffect(() => {
    if (loop.engaged) setFrozenSource(playgroundSource)
  }, [loop.engaged, playgroundSource])

  return (
    <div
      {...loop.loopProps}
      onPointerDown={() => {
        if (frozenSource === null) setFrozenSource(cycleSource)
        loop.handOver()
      }}
      className="flex w-full min-w-0 flex-col items-center gap-3"
    >
      <UpscaleButton
        sourceSize={source}
        disabled={v.disabled}
        onUpscale={(scale) => setLast(`Upscaled ${scale}x to ${source * scale}px`)}
      />
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        <span key={last || `source-${source}`} className="s02-overlay-in">
          {last ? last.toUpperCase() : `SOURCE ${source}PX — OPEN POPOVER AND PICK 2X OR 4X`}
        </span>
      </p>
    </div>
  )
}

export { UpscaleButtonExample }
export default UpscaleButtonExample
