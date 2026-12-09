import * as React from "react"
import { VideoTimeline, type VideoTimelineClip, type VideoTimelineTrack } from "@kumi/ui/video-timeline"
import { useDemoValues } from "@kumi/ui/playground"

const TRACKS: VideoTimelineTrack[] = [
  {
    id: "v2",
    label: "V2 · Titles",
    kind: "title",
    clips: [
      { id: "lower-third", label: "Lower third", start: 12, end: 20, tone: "violet", kind: "title" },
      { id: "cta-card", label: "CTA card", start: 24, end: 30, tone: "cyan", kind: "overlay" },
    ],
  },
  {
    id: "v1",
    label: "V1 · Video",
    kind: "video",
    clips: [
      { id: "hook", label: "Hook — crane", start: 0, end: 8, tone: "sky", kind: "video" },
      { id: "interview", label: "Interview A", start: 8, end: 18, tone: "brand", kind: "video" },
      { id: "broll", label: "B-roll harbour", start: 18, end: 27, tone: "emerald", kind: "video" },
      { id: "outro", label: "Outro sting", start: 27, end: 36, tone: "orange", kind: "video" },
    ],
  },
  {
    id: "a1",
    label: "A1 · Audio",
    kind: "audio",
    clips: [
      { id: "dialogue", label: "Dialogue", start: 0, end: 18, tone: "amber", kind: "audio" },
      { id: "music-bed", label: "Music bed", start: 18, end: 36, tone: "rose", kind: "audio" },
    ],
  },
]

type Values = {
  size: "sm" | "md" | "lg"
  disabled: boolean
}

export function VideoTimelineExample() {
  const v = useDemoValues<Values>("video-timeline")
  const [playhead, setPlayhead] = React.useState(4)
  const [selected, setSelected] = React.useState<VideoTimelineClip | null>(null)

  return (
    <div className="flex w-full max-w-full flex-col gap-3">
      <VideoTimeline
        title="Launch cut — draft 3"
        tracks={TRACKS}
        size={v.size}
        disabled={v.disabled}
        playheadTime={playhead}
        onPlayheadChange={setPlayhead}
        onClipSelect={setSelected}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        PLAYHEAD {playhead.toFixed(1)}S · {selected ? `CLIP "${selected.label}" (${selected.start}S–${selected.end}S)` : "SELECT A CLIP OR PRESS PLAY"}
      </p>
    </div>
  )
}

export function VideoTimelineEmptyExample() {
  return (
    <div className="w-full max-w-full">
      <VideoTimeline title="Untitled sequence" tracks={[]} duration={30} />
    </div>
  )
}

export default VideoTimelineExample
