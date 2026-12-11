import * as React from "react"
import { AudioCard } from "@kumi/ui/audio-card"
import { useDemoValues } from "@kumi/ui/playground"

/* Living preview: a calm autoplay of the transport state. It pauses on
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

const voiceWaveform = Array.from({ length: 48 }, (_, i) => {
  const swell = 0.45 + 0.35 * Math.abs(Math.sin(i * 0.55))
  const jitter = 0.12 * Math.abs(Math.cos(i * 1.7))
  return Math.min(1, Math.max(0.12, swell + jitter - 0.05))
})

const musicWaveform = Array.from({ length: 40 }, (_, i) => {
  const beat = i % 8 < 2 ? 0.9 : 0.45
  const drift = 0.2 * Math.abs(Math.sin(i * 0.4))
  return Math.min(1, Math.max(0.1, beat + drift - 0.15))
})

const STAGES = [
  { playing: false, stingTime: 42 },
  { playing: true, stingTime: 42 },
  { playing: false, stingTime: 0 },
] as const

export function AudioCardExample() {
  const v = useDemoValues<{
    variant: "default" | "muted" | "quiet"
    disabled: boolean
  }>("audio-card")
  const [stage, setStage] = React.useState(0)
  const [manualPlaying, setManualPlaying] = React.useState<boolean | null>(null)
  const [manualTime, setManualTime] = React.useState<number | null>(null)
  const loop = useLivingLoop(() => {
    setManualPlaying(null)
    setManualTime(null)
    setStage((value) => (value + 1) % STAGES.length)
  })
  const current = STAGES[stage] ?? STAGES[0]
  const playing = manualPlaying ?? current.playing
  const stingTime = manualTime ?? current.stingTime

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-4">
      <AudioCard
        title="Standup recap — Tuesday"
        subtitle="Recorded in the product sync"
        kind="Voice note"
        variant={v.variant}
        disabled={v.disabled}
        playing={playing}
        onPlayingChange={setManualPlaying}
        waveform={voiceWaveform}
        duration={96}
      />
      <AudioCard
        title="Generated sting, variant B"
        subtitle="Opening ident for the launch cut"
        kind="Generated"
        variant="muted"
        waveform={musicWaveform}
        duration={64}
        currentTime={stingTime}
        onCurrentTimeChange={setManualTime}
      />
      <AudioCard
        title="Archived board audio"
        kind="Track"
        variant="quiet"
        waveform={musicWaveform}
        duration={128}
        disabled
      />
    </div>
  )
}

export default AudioCardExample
