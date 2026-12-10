import { useState } from "react"

import { FocusScope } from "@kumi/ui/focus-scope"
import { Button } from "@kumi/ui/button"

export default function FocusScopeExample() {
  const [enabled, setEnabled] = useState(false)
  const [log, setLog] = useState("Focus is free. Enable the scope, then Tab around.")

  return (
    <div className="grid w-full max-w-xl gap-4 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" aria-pressed={enabled} onClick={() => setEnabled((value) => !value)}>
          {enabled ? "Release trap" : "Trap focus"}
        </Button>
        <p className="text-sm font-normal text-muted-foreground">
          Press <span className="font-dotmatrix text-foreground">Esc</span> inside the panel to release it.
        </p>
      </div>
      <Button variant="outline" size="sm" className="w-fit" onClick={() => setLog("Outside button clicked.")}>
        Outside button
      </Button>
      <FocusScope
        enabled={enabled}
        variant="contained"
        onEscape={() => {
          setEnabled(false)
          setLog("Escaped - focus restored to the toggle.")
        }}
      >
        <div className="grid gap-2">
          <p className="text-sm font-normal text-foreground">Trapped panel</p>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setLog("First action ran.")}>First action</Button>
            <Button size="sm" variant="outline" onClick={() => setLog("Second action ran.")}>Second action</Button>
            <Button size="sm" variant="ghost" onClick={() => setEnabled(false)}>Done</Button>
          </div>
          <p className="text-sm font-normal text-muted-foreground">Tab wraps inside this panel while enabled.</p>
        </div>
      </FocusScope>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {log.toUpperCase()}
      </p>
    </div>
  )
}
