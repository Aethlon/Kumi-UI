import { useState } from "react"
import { PulseGraph } from "@kumi/ui/pulse-graph"
import { Button } from "@kumi/ui/button"

export default function PulseGraphDemo() {
  const [running, setRunning] = useState(true)
  const [calm, setCalm] = useState(false)

  return (
    <div className="grid w-full max-w-xl gap-3">
      <PulseGraph running={running} onRunningChange={setRunning} bpm={calm ? 58 : 84} animated={!calm} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant={running ? "default" : "outline"} onClick={() => setRunning((value) => !value)}>
          {running ? "Pause" : "Run"}
        </Button>
        <Button type="button" size="sm" variant={calm ? "default" : "outline"} onClick={() => setCalm((value) => !value)}>
          {calm ? "Alert (84 BPM)" : "Calm (58 BPM)"}
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {running ? "Signal traveling" : "Signal frozen"}
        </p>
      </div>
    </div>
  )
}
