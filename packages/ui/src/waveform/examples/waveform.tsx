import * as React from "react"
import { Waveform } from "@kumi/ui/waveform"

const PROGRESS_PRESETS = [0.18, 0.42, 0.66, 0.9] as const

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

export default function WaveformDemo() {
  const [progress, setProgress] = React.useState<number>(PROGRESS_PRESETS[0])
  const [playing, setPlaying] = React.useState(false)
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % PROGRESS_PRESETS.length
    setProgress(PROGRESS_PRESETS[indexRef.current])
    setPlaying(true)
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl gap-3">
      <Waveform
        title="Voice note - take 3"
        duration={184}
        progress={progress}
        onProgressChange={(next) => {
          loop.handOver()
          setProgress(next)
        }}
        playing={playing}
        onPlayingChange={(next) => {
          loop.handOver()
          setPlaying(next)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        {playing ? "Playing - click a bar to seek" : "Paused - press play or click a bar"}
      </p>
    </div>
  )
}
