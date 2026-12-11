import * as React from "react"

import { Sparkline } from "@kumi/ui/sparkline"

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

const WINDOWS = [
  { word: "Rising", data: [4, 7, 5, 9, 6, 11, 8, 12, 10, 14] },
  { word: "Easing", data: [14, 11, 12, 9, 10, 8, 9, 7, 8, 6] },
  { word: "Steady", data: [8, 8, 9, 9, 10, 9, 10, 10, 11, 11] },
] as const

export default function SparklineDemo() {
  const [stage, setStage] = React.useState(0)
  const advance = React.useCallback(
    () => setStage((current) => (current + 1) % WINDOWS.length),
    [],
  )
  const loop = useLivingLoop(advance)
  const current = WINDOWS[stage % WINDOWS.length]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xs flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-xs font-normal text-muted-foreground">Runs / hour</p>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {current.word} · latest {current.data[current.data.length - 1]}
        </p>
      </div>
      {/* Keyed by stage so each window draws once on mount, then holds. */}
      <Sparkline
        key={stage}
        data={[...current.data]}
        label={`Runs per hour, ${current.word.toLowerCase()}, latest ${current.data[current.data.length - 1]}`}
      />
    </div>
  )
}
