import { useState } from "react"

import { VitalsCard } from "@kumi/ui/vitals-card"

export default function VitalsCardDemo() {
  const [running, setRunning] = useState(true)

  return (
    <div className="grid w-full max-w-sm gap-3">
      <VitalsCard bpm={72} spo2={98} temp={36.6} running={running} onRunningChange={setRunning} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {running ? "MONITORING · ECG SWEEPING" : "HELD · TRACE STATIC"}
      </p>
    </div>
  )
}
