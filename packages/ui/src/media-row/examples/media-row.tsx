import * as React from "react"

import type { MediaItem } from "@kumi/ui/media-card"
import { MediaRow } from "@kumi/ui/media-row"

function poster(c1: string, c2: string, orb: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="640" height="360" fill="url(#g)"/><circle cx="480" cy="105" r="48" fill="${orb}" opacity=".85"/><path d="M0 265 Q210 190 430 250 T640 220 L640 360 L0 360 Z" fill="#141416"/><path d="M0 305 Q310 245 640 290 L640 360 L0 360 Z" fill="#09090b"/></svg>`,
  )}`
}

const ITEMS: MediaItem[] = [
  { id: "r1", title: "Relay topology walkthrough", src: poster("#0f172a", "#3b82f6", "#fbbf24"), duration: "12:34", durationSeconds: 754, meta: "18K · 2D", creator: "Kumi Studio" },
  { id: "r2", title: "Matte surfaces, quiet signals", src: poster("#064e3b", "#10b981", "#38bdf8"), duration: "04:07", durationSeconds: 247, meta: "6.2K · 5D", creator: "Aethlon" },
  { id: "r3", title: "Eased tweens over spring physics", src: poster("#1e1b4b", "#8b5cf6", "#fb7185"), duration: "08:51", durationSeconds: 531, meta: "3.9K · 1W", creator: "Kumi Studio" },
  { id: "r4", title: "Tokens that scale with rem", src: poster("#18181b", "#f59e0b", "#22d3ee"), duration: "06:20", durationSeconds: 380, meta: "9.4K · 3D", creator: "Aethlon" },
  { id: "r5", title: "Hairlines, not shadows", src: poster("#31102f", "#fb7185", "#a78bfa"), duration: "02:58", durationSeconds: 178, meta: "1.1K · 6H", creator: "Kumi Studio" },
]

export default function MediaRowDemo() {
  const [status, setStatus] = React.useState("Scroll sideways, or press play")

  return (
    <div className="flex w-full min-w-0 max-w-4xl flex-col gap-3">
      <MediaRow
        title="Up next"
        items={ITEMS}
        onPlayingChange={(_id, media, playing) =>
          setStatus(playing ? `Playing — ${media.title}` : `Paused — ${media.title}`)
        }
      />
      <p aria-live="polite" className="truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {status}
      </p>
    </div>
  )
}
