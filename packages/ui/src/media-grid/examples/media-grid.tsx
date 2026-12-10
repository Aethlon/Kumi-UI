import * as React from "react"

import type { MediaItem } from "@kumi/ui/media-card"
import { MediaGrid } from "@kumi/ui/media-grid"

const ITEMS: MediaItem[] = [
  { id: "g1", title: "Relay topology walkthrough", src: "https://picsum.photos/seed/kumi-mgrid-1/640/360", duration: "12:34", durationSeconds: 754, meta: "18K — 2D", creator: "Kumi Studio" },
  { id: "g2", title: "Matte surfaces, quiet signals", src: "https://picsum.photos/seed/kumi-mgrid-2/640/360", duration: "04:07", durationSeconds: 247, meta: "6.2K — 5D", creator: "Aethlon" },
  { id: "g3", title: "Eased tweens over spring physics", duration: "08:51", durationSeconds: 531, meta: "3.9K — 1W", creator: "Kumi Studio" },
  { id: "g4", title: "Tokens that scale with rem", src: "https://picsum.photos/seed/kumi-mgrid-4/640/360", duration: "06:20", durationSeconds: 380, meta: "9.4K — 3D", creator: "Aethlon" },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function MediaGridDemo() {
  const [status, setStatus] = React.useState("Only one card plays at a time")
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
    }, 3000)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="flex w-full min-w-0 max-w-4xl flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <MediaGrid
        title="Latest uploads"
        items={ITEMS}
        playingId={playingId}
        onPlayingChange={(id, media, playing) => {
          setStopped(true)
          setPlayingId(id)
          setStatus(playing ? `Playing — ${media.title}` : `Paused — ${media.title} (${id ?? "none"})`)
        }}
        onLongPress={(media) => {
          setStopped(true)
          setStatus(`Held — ${media.title}`)
        }}
      />
      <p aria-live="polite" className="truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {status}
      </p>
    </div>
  )
}
