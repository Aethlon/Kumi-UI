import * as React from "react"

import { MediaCard, type MediaItem } from "@kumi/ui/media-card"

const FEATURED: MediaItem = {
  id: "m1",
  title: "Relay topology, explained in twelve minutes",
  src: "https://picsum.photos/seed/kumi-media-1/640/360",
  duration: "12:34",
  durationSeconds: 754,
  meta: "18K · 2D",
  creator: "Kumi Studio",
}

const SECONDARY: MediaItem = {
  id: "m2",
  title: "Shipped: matte surfaces and quiet signals",
  duration: "04:07",
  durationSeconds: 247,
  meta: "6.2K · 5D",
  creator: "Aethlon",
}

const ITEMS: MediaItem[] = [FEATURED, SECONDARY]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living example: playback hands from card to card every 2.6s, pausing on
   hover/focus. Pressing play or pause hands the demo over permanently. */
export default function MediaCardDemo() {
  const [status, setStatus] = React.useState("Press play on either card")
  const [playingId, setPlayingId] = React.useState<string | null>(null)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setPlayingId((current) => {
        const index = ITEMS.findIndex((item) => item.id === current)
        const next = ITEMS[(index + 1) % ITEMS.length]
        if (next) setStatus(`Playing — ${next.title}`)
        return next?.id ?? null
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="flex w-full min-w-0 max-w-2xl flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2">
        {ITEMS.map((media) => (
          <MediaCard
            key={media.id}
            media={media}
            playing={playingId === media.id}
            onPlayToggle={(item, playing) => {
              setStopped(true)
              setPlayingId(playing ? item.id : null)
              setStatus(`${playing ? "Playing" : "Paused"} — ${item.title}`)
            }}
          />
        ))}
      </div>
      <p aria-live="polite" className="truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {status}
      </p>
    </div>
  )
}
