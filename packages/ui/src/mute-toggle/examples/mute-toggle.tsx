import * as React from "react"

import { Button } from "@kumi/ui/button"
import { MuteToggle, MUTE_DURATIONS, type MuteDuration } from "@kumi/ui/mute-toggle"

export default function MuteToggleExample() {
  const [muted, setMuted] = React.useState(false)
  const [duration, setDuration] = React.useState<MuteDuration>("1h")

  function cycleDuration() {
    setDuration((current) => {
      const index = MUTE_DURATIONS.indexOf(current)
      return MUTE_DURATIONS[(index + 1) % MUTE_DURATIONS.length] ?? "1h"
    })
  }

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-4">
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Mute options">
        <Button type="button" size="sm" variant="secondary" className="min-h-9 sm:min-h-7" onClick={cycleDuration}>
          Cycle duration: {duration}
        </Button>
      </div>
      <MuteToggle
        label="Design crit"
        muted={muted}
        onMutedChange={setMuted}
        duration={duration}
        onDurationChange={setDuration}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {muted ? `Muted for ${duration}` : "Not muted"}
      </p>
    </div>
  )
}
