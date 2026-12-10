import { useState } from "react"
import { MediaPlayerBar } from "@kumi/ui/media-player-bar"
import { Button } from "@kumi/ui/button"

const TRACKS = [
  { title: "Night Drive", subtitle: "The North Loop - Signals", duration: 214 },
  { title: "Half Light", subtitle: "June Park - Signals", duration: 187 },
  { title: "Static Bloom", subtitle: "Fern & Co - Greenhouse", duration: 243 },
]

export default function MediaPlayerBarDemo() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const track = TRACKS[index]

  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(TRACKS.length - 1, next))
    setIndex(clamped)
  }

  return (
    <div className="grid w-full max-w-xl gap-3">
      <MediaPlayerBar
        key={track.title}
        title={track.title}
        subtitle={track.subtitle}
        duration={track.duration}
        playing={playing}
        onPlayingChange={setPlaying}
        onPrevious={() => go(index - 1)}
        onNext={() => go(index + 1)}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="outline" disabled={index === 0} onClick={() => go(index - 1)}>
          Previous track
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={index === TRACKS.length - 1}
          onClick={() => go(index + 1)}
        >
          Next track
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          Track {index + 1}/{TRACKS.length} - {playing ? "playing" : "paused"}
        </p>
      </div>
    </div>
  )
}
