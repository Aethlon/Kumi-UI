import { useState } from "react"

import { TelemetryCard } from "@kumi/ui/telemetry-card"

export default function TelemetryCardDemo() {
  const [running, setRunning] = useState(true)
  const [last, setLast] = useState("—")

  return (
    <div className="grid w-full max-w-sm gap-3">
      <TelemetryCard
        label="CPU load"
        value={64}
        unit="%"
        min={0}
        max={100}
        warnAt={85}
        running={running}
        onRunningChange={setRunning}
        onTick={(value, tick) => setLast(`${value}% · T+${String(tick).padStart(4, "0")}`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {`LAST TICK ${last}`}
      </p>
    </div>
  )
}
