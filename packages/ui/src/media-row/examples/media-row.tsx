import * as React from "react"

import type { MediaItem } from "@kumi/ui/media-card"
import { MediaRow } from "@kumi/ui/media-row"

const ITEMS: MediaItem[] = [
  { id: "r1", title: "Relay topology walkthrough", src: "https://picsum.photos/seed/kumi-mrow-1/640/360", duration: "12:34", durationSeconds: 754, meta: "18K · 2D", creator: "Kumi Studio" },
  { id: "r2", title: "Matte surfaces, quiet signals", src: "https://picsum.photos/seed/kumi-mrow-2/640/360", duration: "04:07", durationSeconds: 247, meta: "6.2K · 5D", creator: "Aethlon" },
  { id: "r3", title: "Eased tweens over spring physics", src: "https://picsum.photos/seed/kumi-mrow-3/640/360", duration: "08:51", durationSeconds: 531, meta: "3.9K · 1W", creator: "Kumi Studio" },
  { id: "r4", title: "Tokens that scale with rem", src: "https://picsum.photos/seed/kumi-mrow-4/640/360", duration: "06:20", durationSeconds: 380, meta: "9.4K · 3D", creator: "Aethlon" },
  { id: "r5", title: "Hairlines, not shadows", src: "https://picsum.photos/seed/kumi-mrow-5/640/360", duration: "02:58", durationSeconds: 178, meta: "1.1K · 6H", creator: "Kumi Studio" },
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
