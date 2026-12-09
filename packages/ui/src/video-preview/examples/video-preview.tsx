import * as React from "react"

import { useDemoValues } from "@kumi/ui/playground"
import { VideoPreview } from "@kumi/ui/video-preview"

export function VideoPreviewExample() {
  const v = useDemoValues<{ variant: "default" | "quiet" }>("video-preview")
  const [readout, setReadout] = React.useState("READY · 00:12")

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <VideoPreview
        variant={v.variant}
        title="Agent run replay — takeoff"
        meta="MP4 · 1280×720"
        posterLabel="Scene 04 · 1280×720"
        duration={96}
        defaultTime={12}
        onPlayingChange={(playing) =>
          setReadout(playing ? "PLAYING" : "PAUSED")
        }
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
        {readout}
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
