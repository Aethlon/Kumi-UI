import * as React from "react"
import { AudioPlayerCard } from "@kumi/ui/audio-player-card"
import { useDemoValues } from "@kumi/ui/playground"

/* Living preview: a calm autoplay cycling the current track. It pauses on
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

function coverArt(c1: string, c2: string, ring: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="96" height="96" rx="16" fill="url(#g)"/><circle cx="48" cy="48" r="24" fill="none" stroke="${ring}" stroke-width="3" opacity=".75"/><circle cx="48" cy="48" r="9" fill="${ring}"/></svg>`,
  )}`
}

const TRACKS = [
  { id: "night-drive", title: "Night Drive", artist: "The North Loop", album: "Signals", duration: 214, artworkSrc: coverArt("#0f172a", "#3b82f6", "#38bdf8"), artworkAlt: "Signals cover art" },
  { id: "half-light", title: "Half Light", artist: "June Park", album: "Signals", duration: 187, artworkSrc: coverArt("#064e3b", "#10b981", "#34d399"), artworkAlt: "Half Light cover art" },
  { id: "static-bloom", title: "Static Bloom", artist: "Fern & Co", album: "Greenhouse", duration: 243, artworkSrc: coverArt("#1e1b4b", "#8b5cf6", "#fb7185"), artworkAlt: "Greenhouse cover art" },
]

type Values = {
  queueOpen: boolean
  disabled: boolean
}

export default function AudioPlayerCardDemo() {
  const v = useDemoValues<Values>("audio-player-card")
  const [trackIndex, setTrackIndex] = React.useState(0)
  const [queueOpen, setQueueOpen] = React.useState(v.queueOpen)
  const [playing, setPlaying] = React.useState(false)
  const loop = useLivingLoop(() => setTrackIndex((value) => (value + 1) % TRACKS.length))

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <AudioPlayerCard
        tracks={TRACKS}
        trackIndex={trackIndex}
        onTrackIndexChange={(idx) => setTrackIndex(idx)}
        playing={playing}
        onPlayingChange={setPlaying}
        queueOpen={v.queueOpen || queueOpen}
        onQueueOpenChange={setQueueOpen}
        disabled={v.disabled}
        defaultVolume={70}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        TRACK {trackIndex + 1}/{TRACKS.length} · {playing ? "PLAYING" : "PAUSED"} · {TRACKS[trackIndex]?.title}
      </p>
    </div>
  )
}
