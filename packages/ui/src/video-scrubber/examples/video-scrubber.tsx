import * as React from "react"
import { VideoScrubber } from "@kumi/ui/video-scrubber"

const FRAMES = [
  { label: "Cold open", time: 0 },
  { label: "Studio wide", time: 18 },
  { label: "Close-up", time: 42 },
  { label: "Montage", time: 75 },
  { label: "Interview", time: 110 },
  { label: "Finale", time: 142 },
]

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
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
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

export default function VideoScrubberDemo() {
  const [position, setPosition] = React.useState(18)
  const indexRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % FRAMES.length
    setPosition(FRAMES[indexRef.current].time)
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <VideoScrubber
        title="Launch film"
        duration={160}
        frames={FRAMES}
        position={position}
        onPositionChange={(next) => {
          loop.handOver()
          setPosition(next)
        }}
      />
    </div>
  )
}
