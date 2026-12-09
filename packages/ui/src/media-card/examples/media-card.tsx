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

export default function MediaCardDemo() {
  const [status, setStatus] = React.useState("Press play on either card")

  return (
    <div className="flex w-full min-w-0 max-w-2xl flex-col gap-3">
      <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2">
        {[FEATURED, SECONDARY].map((media) => (
          <MediaCard
            key={media.id}
            media={media}
            onPlayToggle={(item, playing) =>
              setStatus(`${playing ? "Playing" : "Paused"} — ${item.title}`)
            }
          />
        ))}
      </div>
      <p aria-live="polite" className="truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {status}
      </p>
    </div>
  )
}
