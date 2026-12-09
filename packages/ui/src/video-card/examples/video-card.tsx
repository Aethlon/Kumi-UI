import * as React from "react"

import { Button } from "@kumi/ui/button"
import { VideoCard, type VideoItem } from "@kumi/ui/video-card"

function frameThumb(c1: string, c2: string, orb: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="640" height="360" fill="url(#g)"/><circle cx="475" cy="108" r="50" fill="${orb}" opacity=".85"/><path d="M0 265 Q200 185 410 250 T640 215 L640 360 L0 360 Z" fill="#141416"/><path d="M0 308 Q300 245 640 295 L640 360 L0 360 Z" fill="#09090b"/></svg>`,
  )}`
}

const INITIAL: VideoItem[] = [
  {
    id: "v1",
    title: "Relay topology walkthrough",
    src: frameThumb("#0f172a", "#3b82f6", "#fbbf24"),
    duration: "12:34",
    durationSeconds: 754,
    meta: "18K · 2D",
    creator: "Kumi Studio",
    progress: 64,
  },
  {
    id: "v2",
    title: "Matte surfaces, quiet signals",
    src: frameThumb("#064e3b", "#10b981", "#38bdf8"),
    duration: "04:07",
    durationSeconds: 247,
    meta: "6.2K · 5D",
    creator: "Aethlon",
    progress: 100,
  },
  {
    id: "v3",
    title: "Tokens that scale with rem",
    duration: "06:20",
    durationSeconds: 380,
    meta: "9.4K · 3D",
    creator: "Aethlon",
    progress: 0,
  },
]

export default function VideoCardDemo() {
  const [items, setItems] = React.useState(INITIAL)
  const [status, setStatus] = React.useState("Resume where you left off")

  function bump() {
    setItems((current) =>
      current.map((item) =>
        item.id === "v1" ? { ...item, progress: Math.min(100, (item.progress ?? 0) + 18) } : item
      )
    )
    setStatus("Progress advanced on the first video")
  }

  return (
    <div className="flex w-full min-w-0 max-w-4xl flex-col gap-3">
      <div className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-3">
        {items.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            onPlayToggle={(item, playing) =>
              setStatus(`${playing ? "Playing" : "Paused"} — ${item.title}`)
            }
          />
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2 px-1">
        <Button variant="secondary" size="sm" onClick={bump}>
          Advance progress
        </Button>
        <p aria-live="polite" className="min-w-0 flex-1 truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {status}
        </p>
      </div>
    </div>
  )
}
