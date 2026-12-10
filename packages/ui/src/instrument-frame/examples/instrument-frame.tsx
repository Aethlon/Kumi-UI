import * as React from "react"

import { Button } from "@kumi/ui/button"
import { InstrumentFrame } from "@kumi/ui/instrument-frame"

export default function InstrumentFrameExample() {
  const [playing, setPlaying] = React.useState(true)
  const [tick, setTick] = React.useState(0)

  React.useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setTick((value) => value + 1)
    }, 1000)
    return () => window.clearInterval(id)
  }, [playing])

  const cpu = 38 + (tick % 7)
  const mem = 61 + (tick % 5)
  const queue = 2 + (tick % 3)

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Instrument controls">
        <Button
          type="button"
          size="sm"
          variant={playing ? "secondary" : "default"}
          aria-pressed={playing}
          onClick={() => setPlaying((value) => !value)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          {playing ? "Pause telemetry" : "Resume telemetry"}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setTick(0)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Reset readouts
        </Button>
      </div>
      <InstrumentFrame
        title="Run telemetry"
        meta="#A013F"
        statusLabel={playing ? "Live" : "Paused"}
        live={playing}
        readouts={[
          { label: "CPU", value: `${cpu}%`, tone: "brand" },
          { label: "Memory", value: `${mem}%`, tone: "neutral" },
          { label: "Queue", value: `${queue}`, tone: "emerald" },
          { label: "Errors", value: "0", tone: "rose" },
        ]}
        footer={
          <>
            <span>Streaming from the run instrument</span>
            <span className="font-dotmatrix text-xs tracking-wider uppercase">
              Tick {tick}
            </span>
          </>
        }
      >
        <p className="text-sm font-normal text-foreground">
          Readouts update every second while live.
        </p>
        <p className="text-sm font-normal text-muted-foreground">
          Pause freezes the values above; the frame chrome stays put.
        </p>
      </InstrumentFrame>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {playing ? "Live" : "Paused"} - tick {tick}
      </p>
    </div>
  )
}
