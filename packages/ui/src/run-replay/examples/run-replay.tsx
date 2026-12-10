import * as React from "react"

import { RunReplay } from "@kumi/ui/run-replay"

export default function RunReplayDemo() {
  const [position, setPosition] = React.useState(0)
  const [playing, setPlaying] = React.useState(false)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <RunReplay
        durationSeconds={96}
        markers={[
          { at: 12, label: "PLAN" },
          { at: 48, label: "RETRIEVE" },
          { at: 81, label: "VERIFY" },
        ]}
        subtitle="RUN-0420"
        onScrub={setPosition}
        onPlayingChange={setPlaying}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        POSITION / {position}S · {playing ? "PLAYING" : "PAUSED"}
      </p>
    </div>
  )
}
