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

const CLIP_STOPS: VideoTimelineClip[] = [
  { id: "hook", label: "Hook — crane", start: 0, end: 8, tone: "sky", kind: "video" },
  { id: "interview", label: "Interview A", start: 8, end: 18, tone: "brand", kind: "video" },
  { id: "broll", label: "B-roll harbour", start: 18, end: 27, tone: "emerald", kind: "video" },
  { id: "outro", label: "Outro sting", start: 27, end: 36, tone: "orange", kind: "video" },
]

type Values = {
  size: "sm" | "md" | "lg"
  disabled: boolean
}

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    loopProps: {
      "data-autoplay": engaged
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export function VideoTimelineExample() {
  const v = useDemoValues<Values>("video-timeline")
  const [playhead, setPlayhead] = React.useState(4)
  const [selected, setSelected] = React.useState<VideoTimelineClip | null>(null)
  const [selectedId, setSelectedId] = React.useState<string>("hook")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % CLIP_STOPS.length
    const clip = CLIP_STOPS[stageRef.current]
    if (!clip) return
    setSelectedId(clip.id)
    setSelected(clip)
    setPlayhead(clip.start)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-full flex-col gap-3">
      <VideoTimeline
        title="Launch cut — draft 3"
        tracks={TRACKS}
        size={v.size}
        disabled={v.disabled}
        playheadTime={playhead}
        selectedClipId={selectedId}
        onPlayheadChange={setPlayhead}
        onClipSelect={(clip) => {
          setSelected(clip)
          setSelectedId(clip.id)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        <span key={`${playhead}-${selected?.id ?? ""}`} className="s02-overlay-in">
          PLAYHEAD {playhead.toFixed(1)}S ·{" "}
          {selected
            ? `CLIP "${selected.label}" (${selected.start}S–${selected.end}S)`
            : "SELECT A CLIP OR PRESS PLAY"}
        </span>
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
