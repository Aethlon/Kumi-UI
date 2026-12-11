import * as React from "react"

import { useDemoValues } from "@kumi/ui/playground"
import { VideoPreview } from "@kumi/ui/video-preview"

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

export function VideoPreviewExample() {
  const v = useDemoValues<{ variant: "default" | "quiet" }>("video-preview")
  const [readout, setReadout] = React.useState("READY · 00:12")
  const [playing, setPlaying] = React.useState(false)
  const playingRef = React.useRef(false)
  const loop = useLivingLoop(() => {
    const next = !playingRef.current
    playingRef.current = next
    setPlaying(next)
    setReadout(next ? "PLAYING" : "PAUSED")
  })

  return (
    <div
      {...loop.loopProps}
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3"
    >
      <VideoPreview
        variant={v.variant}
        title="Agent run replay — takeoff"
        meta="MP4 · 1280×720"
        posterLabel="Scene 04 · 1280×720"
        duration={96}
        defaultTime={12}
        playing={playing}
        onPlayingChange={(next) => {
          playingRef.current = next
          setPlaying(next)
          setReadout(next ? "PLAYING" : "PAUSED")
        }}
        onMutedChange={(muted) =>
          setReadout(muted ? "MUTED" : "SOUND ON")
        }
        onSeek={(time) =>
          setReadout(
            `SEEK ${String(Math.floor(time / 60)).padStart(2, "0")}:${String(
              Math.floor(time % 60),
            ).padStart(2, "0")}`,
          )
        }
      />
      <p
        aria-live="polite"
        className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground uppercase tabular-nums"
      >
        <span key={readout} className="s02-overlay-in">
          {readout}
        </span>
      </p>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Press play to run the simulated clock, click the progress line (or
        focus it and use ← →) to seek, and toggle mute beside it.
      </p>

      <VideoPreview
        variant="quiet"
        size="sm"
        title="Motion study B — quiet panel"
        meta="MOV · 640×360"
        posterLabel="640×360 · 16:9"
        duration={36}
        defaultMuted
      />
    </div>
  )
}

export default VideoPreviewExample
