import * as React from "react"

import { RunTransit } from "@kumi/ui/run-transit"

/** Calm autoplay: pauses on hover/focus, hands over permanently on interaction. */
function useLivingLoop(tick: () => void, intervalMs = 2600) {
  const [reduceMotion] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const autoplay = !reduceMotion && !paused && !engaged
  const tickRef = React.useRef(tick)

  React.useEffect(() => {
    tickRef.current = tick
  }, [tick])

  React.useEffect(() => {
    if (!autoplay) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [autoplay, intervalMs])

  return {
    autoplay,
    interactionProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: () => setEngaged(true),
      onKeyDown: () => setEngaged(true),
    },
  }
}

export default function RunTransitDemo() {
  const [progress, setProgress] = React.useState(62)
  const { autoplay, interactionProps } = useLivingLoop(() => {
    setProgress((current) => (current >= 100 ? 0 : current + 12))
  })

  return (
    <div
      data-autoplay={autoplay}
      className="flex w-full max-w-2xl flex-col gap-4"
      {...interactionProps}
    >
      <RunTransit
        origin={{ label: "Intake" }}
        destination={{ label: "Production" }}
        progress={progress / 100}
        eta={7}
      />
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="range"
          aria-label="Route progress"
          min={0}
          max={100}
          step={1}
          value={progress}
          onChange={(event) => setProgress(Number(event.target.value))}
          className="min-h-11 w-full max-w-xs cursor-pointer accent-[var(--brand)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        />
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          POSITION / {progress}%
        </p>
      </div>
      <RunTransit
        origin={{ label: "Intake" }}
        destination={{ label: "Review" }}
        progress={0.35}
        eta="00:14:20"
        elapsed="00:09:05"
        delayed
      />
    </div>
  )
}
