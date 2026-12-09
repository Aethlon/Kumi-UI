import { VideoTimeline, type VideoTimelineTrack } from "@kumi/ui/video-timeline"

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

export function VideoTimelineExample() {
  return (
    <div className="w-full max-w-full">
      <VideoTimeline title="Launch cut — draft 3" tracks={TRACKS} defaultPlayheadTime={4} />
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
