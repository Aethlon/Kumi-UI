import * as React from "react"

import { QuickBar } from "@kumi/ui/quick-bar"

export function QuickBarExample() {
  const [log, setLog] = React.useState("Attach and mic included — try the docked variant below.")
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <QuickBar
        onSend={(value) => setLog(`Sent from bar: “${value}”.`)}
        onAttach={() => setLog("Attach pressed — parent opens the file picker.")}
        onMicToggle={(recording) => setLog(recording ? "Mic on." : "Mic off.")}
      />
      <QuickBar variant="docked" label="Docked message" placeholder="Docked at thread bottom…" />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {log}
      </p>
    </div>
  )
}

export default QuickBarExample
