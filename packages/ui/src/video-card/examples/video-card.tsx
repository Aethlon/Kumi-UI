import * as React from "react"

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

const PROGRESS_STEPS = [64, 82, 100, 64] as const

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

export default function VideoCardDemo() {
  const [items, setItems] = React.useState(INITIAL)
  const [status, setStatus] = React.useState("Resume where you left off")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % PROGRESS_STEPS.length
    const progress = PROGRESS_STEPS[stageRef.current] ?? 64
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === "v1" ? { ...item, progress } : item,
      ),
    )
    setStatus(
      progress >= 100
        ? "Walkthrough finished — marked watched"
        : "Progress advanced on the first video",
    )
  })

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-4xl flex-col gap-3">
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
      <p
        aria-live="polite"
        className="min-w-0 truncate px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase"
      >
        <span key={status} className="s02-overlay-in">
          {status}
        </span>
      </p>
    </div>
  )
}
