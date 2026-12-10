import { useState } from "react"

import { InterventionPanel } from "@kumi/ui/intervention-panel"

export function InterventionPanelExample() {
  const [log, setLog] = useState("No action yet")
  return (
    <div className="grid w-full max-w-md gap-3">
      <InterventionPanel
        title="Deploy relay"
        description="Operator controls for the live run."
        stepLabel="STEP 3 OF 8 · FETCH_TELEMETRY"
        defaultNote="Throttle writes above 80% fan-out."
        onPause={() => setLog("Last action: paused")}
        onResume={() => setLog("Last action: resumed")}
        onStop={() => setLog("Last action: stopped")}
        onSaveNote={(note) => setLog(`Last action: saved note (${note.length} chars)`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">{log}</p>
    </div>
  )
}
