import * as React from "react"

import type { MediaItem } from "@kumi/ui/media-card"
import { MediaGrid } from "@kumi/ui/media-grid"

const ITEMS: MediaItem[] = [
  { id: "g1", title: "Relay topology walkthrough", src: "https://picsum.photos/seed/kumi-mgrid-1/640/360", duration: "12:34", durationSeconds: 754, meta: "18K · 2D", creator: "Kumi Studio" },
  { id: "g2", title: "Matte surfaces, quiet signals", src: "https://picsum.photos/seed/kumi-mgrid-2/640/360", duration: "04:07", durationSeconds: 247, meta: "6.2K · 5D", creator: "Aethlon" },
  { id: "g3", title: "Eased tweens over spring physics", duration: "08:51", durationSeconds: 531, meta: "3.9K · 1W", creator: "Kumi Studio" },
  { id: "g4", title: "Tokens that scale with rem", src: "https://picsum.photos/seed/kumi-mgrid-4/640/360", duration: "06:20", durationSeconds: 380, meta: "9.4K · 3D", creator: "Aethlon" },
]

export default function MediaGridDemo() {
  const [status, setStatus] = React.useState("Only one card plays at a time")

  return (
    <div className="flex w-full min-w-0 max-w-4xl flex-col gap-3">
      <MediaGrid
        title="Latest uploads"
        items={ITEMS}
        onPlayingChange={(id, media, playing) =>
          setStatus(playing ? `Playing — ${media.title}` : `Paused — ${media.title} (${id ?? "none"})`)
        }
      />
      <p aria-live="polite" className="truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {status}
      </p>
    </div>
  )
}
