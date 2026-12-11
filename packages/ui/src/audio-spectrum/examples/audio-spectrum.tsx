import * as React from "react"
import { AudioSpectrum } from "@kumi/ui/audio-spectrum"

const LIVE = [0.9, 0.75, 0.85, 0.6, 0.7, 0.45, 0.8, 0.55, 0.65, 0.4, 0.5, 0.35, 0.45, 0.3, 0.4, 0.25]
const CALM = [0.35, 0.3, 0.4, 0.28, 0.32, 0.22, 0.3, 0.2, 0.26, 0.18, 0.22, 0.15, 0.18, 0.12, 0.16, 0.1]

export default function AudioSpectrumDemo() {
  const [progress, setProgress] = React.useState(0.25)
  const [playing, setPlaying] = React.useState(false)
  const [live, setLive] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    const id = window.setInterval(() => setLive((value) => !value), 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  React.useEffect(() => {
    if (!playing) return undefined
    const timer = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 1) {
          setPlaying(false)
          return 1
        }
        return Math.min(1, value + 0.01)
      })
    }, 140)
    return () => window.clearInterval(timer)
  }, [playing])

  return (
    <div
      className="grid w-full max-w-xl gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <AudioSpectrum
        title={live ? "Spectrum - live take" : "Spectrum - calm take"}
        values={live ? LIVE : CALM}
        duration={212}
        progress={progress}
        onProgressChange={setProgress}
        playing={playing}
        onPlayingChange={setPlaying}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setLive((value) => !value)}
          className="inline-flex min-h-11 items-center rounded-lg border border-border/35 bg-card px-2.5 py-1 text-xs font-normal text-card-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none"
        >
          Switch take
        </button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {playing ? "Playing - hover a band" : "Paused - press play"}
        </p>
      </div>
    </div>
  )
}
