import * as React from "react"

import { RunReplay } from "@kumi/ui/run-replay"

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

export default function RunReplayDemo() {
  const [position, setPosition] = React.useState(0)
  const [playing, setPlaying] = React.useState(false)
  const demoRef = React.useRef<HTMLDivElement>(null)
  const { autoplay, interactionProps } = useLivingLoop(() => {
    demoRef.current
      ?.querySelector<HTMLButtonElement>('button[aria-label="Play replay"], button[aria-label="Pause replay"]')
      ?.click()
  })

  return (
    <div
      ref={demoRef}
      data-autoplay={autoplay}
      className="flex w-full min-w-0 flex-col gap-3"
      {...interactionProps}
    >
      <RunReplay
        durationSeconds={96}
        markers={[
          { at: 12, label: "PLAN" },
          { at: 48, label: "RETRIEVE" },
          { at: 81, label: "VERIFY" },
        ]}
        subtitle="RUN-0420"
        onScrub={setPosition}
        onPlayingChange={setPlaying}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        POSITION / {position}S · {playing ? "PLAYING" : "PAUSED"}
      </p>
    </div>
  )
}
