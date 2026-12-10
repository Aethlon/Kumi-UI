import { useState } from "react"

import { TelemetryStrip } from "@kumi/ui/telemetry-strip"
import type { TelemetryChannel } from "@kumi/ui/telemetry-strip"

const CHANNELS: TelemetryChannel[] = [
  { id: "cpu", label: "CPU", value: 42, unit: "%", min: 5, max: 95 },
  { id: "mem", label: "Memory", value: 61, unit: "%", min: 10, max: 95 },
  { id: "net", label: "Network", value: 18, unit: "Mb/s", min: 0, max: 200 },
  { id: "queue", label: "Queue", value: 7, unit: "jobs", min: 0, max: 120 },
]

export default function TelemetryStripDemo() {
  const [running, setRunning] = useState(true)
  const [tick, setTick] = useState(0)

  return (
    <div className="grid w-full max-w-lg gap-3">
      <TelemetryStrip
        channels={CHANNELS}
        running={running}
        onRunningChange={setRunning}
        onTick={(_, nextTick) => setTick(nextTick)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {`${running ? "STREAMING" : "HELD"} · LAST TICK ${String(tick).padStart(4, "0")}`}
      </p>
    </div>
  )
}
