import * as React from "react"

import { Button } from "@kumi/ui/button"
import { VideoCard, type VideoItem } from "@kumi/ui/video-card"

const INITIAL: VideoItem[] = [
  {
    id: "v1",
    title: "Relay topology walkthrough",
    src: "https://picsum.photos/seed/kumi-video-1/640/360",
    duration: "12:34",
    durationSeconds: 754,
    meta: "18K · 2D",
    creator: "Kumi Studio",
    progress: 64,
  },
  {
    id: "v2",
    title: "Matte surfaces, quiet signals",
    src: "https://picsum.photos/seed/kumi-video-2/640/360",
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
