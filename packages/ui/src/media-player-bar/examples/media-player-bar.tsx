import * as React from "react"

import { MediaPlayerBar } from "@kumi/ui/media-player-bar"

const TRACKS = [
  { title: "Night Drive", subtitle: "The North Loop - Signals", duration: 214 },
  { title: "Half Light", subtitle: "June Park - Signals", duration: 187 },
  { title: "Static Bloom", subtitle: "Fern & Co - Greenhouse", duration: 243 },
]

/* Living preview: toggles playback every 2.6s so the seek position visibly
   advances and pauses. Pauses on hover/focus, hands over permanently on the
   first transport interaction, static under prefers-reduced-motion. */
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

export default function MediaPlayerBarDemo() {
  const [index, setIndex] = React.useState(0)
  const [playing, setPlaying] = React.useState(false)
  const track = TRACKS[index]
  const loop = useLivingLoop(() => setPlaying((current) => !current))

  const go = (next: number) => {
    loop.handOver()
    setIndex(Math.max(0, Math.min(TRACKS.length - 1, next)))
  }

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl gap-3">
      <MediaPlayerBar
        key={track.title}
        title={track.title}
        subtitle={track.subtitle}
        duration={track.duration}
        playing={playing}
        onPlayingChange={(next) => {
          loop.handOver()
          setPlaying(next)
        }}
        onPrevious={() => go(index - 1)}
        onNext={() => go(index + 1)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Track {index + 1}/{TRACKS.length} - {playing ? "playing" : "paused"}
      </p>
    </div>
  )
}
