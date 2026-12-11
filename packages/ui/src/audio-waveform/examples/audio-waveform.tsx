import * as React from "react"
import { AudioWaveform } from "@kumi/ui/audio-waveform"

/* Living preview: a calm autoplay alternating the playing state and data.
   It pauses on hover/focus, hands over permanently on the first user
   interaction, and stays static under prefers-reduced-motion. */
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

const STAGES = [
  { playing: true, data: [0.4, 0.7, 0.5, 0.9, 0.6, 1, 0.75, 0.45, 0.8, 0.55, 0.95, 0.5, 0.65, 0.85, 0.4, 0.6] },
  { playing: false, data: [0.3, 0.5, 0.35, 0.6, 0.4, 0.55, 0.3, 0.5, 0.45, 0.65, 0.4, 0.7, 0.5, 0.6, 0.35, 0.55] },
  { playing: true, data: [0.8, 0.45, 0.95, 0.55, 0.7, 0.4, 0.9, 0.6, 0.5, 0.85, 0.65, 0.4, 0.75, 0.5, 0.6, 0.45] },
] as const

export default function AudioWaveformDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage] ?? STAGES[0]

  return (
    <div {...loop.loopProps} className="grid gap-5">
      <AudioWaveform playing={current.playing} data={[...current.data]} />
      <AudioWaveform data={[0.3, 0.5, 0.35, 0.6, 0.4, 0.55, 0.3, 0.5]} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        {current.playing ? "PLAYING" : "PAUSED"} · LIVE PREVIEW
      </p>
    </div>
  )
}
