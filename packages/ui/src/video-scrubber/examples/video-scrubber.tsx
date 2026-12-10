import * as React from "react"
import { VideoScrubber } from "@kumi/ui/video-scrubber"
import { Button } from "@kumi/ui/button"
import { Pause, Play } from "@phosphor-icons/react"

const FRAMES = [
  { label: "Cold open", time: 0 },
  { label: "Studio wide", time: 18 },
  { label: "Close-up", time: 42 },
  { label: "Montage", time: 75 },
  { label: "Interview", time: 110 },
  { label: "Finale", time: 142 },
]

export default function VideoScrubberDemo() {
  const [position, setPosition] = React.useState(18)
  const [playing, setPlaying] = React.useState(false)
  const [readout, setReadout] = React.useState("Studio wide")

  React.useEffect(() => {
    if (!playing) return undefined
    const timer = window.setInterval(() => {
      setPosition((value) => {
        if (value >= 160) {
          setPlaying(false)
          return 160
        }
        return value + 1
      })
    }, 500)
    return () => window.clearInterval(timer)
  }, [playing])

  return (
    <div className="grid w-full max-w-xl gap-3">
      <VideoScrubber
        title="Launch film"
        duration={160}
        frames={FRAMES}
        position={position}
        onPositionChange={setPosition}
        onFrameHover={(frame) => setReadout(frame.label ?? "Frame")}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="outline" aria-label={playing ? "Pause preview" : "Play preview"} onClick={() => setPlaying((value) => !value)}>
          {playing ? <Pause size={16} weight="light" aria-hidden /> : <Play size={16} weight="light" aria-hidden />}
          {playing ? "Pause preview" : "Play preview"}
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {readout} - {playing ? "playing" : "paused"}
        </p>
      </div>
    </div>
  )
}
