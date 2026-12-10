import { useState } from "react"

import { Presence } from "@kumi/ui/presence"
import { Button } from "@kumi/ui/button"

type Effect = "fade" | "slide" | "scale" | "none"

export default function PresenceExample() {
  const [present, setPresent] = useState(true)
  const [effect, setEffect] = useState<Effect>("slide")
  const [keepMounted, setKeepMounted] = useState(false)
  const [log, setLog] = useState("Mounted")

  return (
    <div className="grid w-full max-w-xl gap-4 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" aria-pressed={present} onClick={() => setPresent((value) => !value)}>
          {present ? "Unmount panel" : "Mount panel"}
        </Button>
        <Button
          size="sm"
          variant="outline"
          aria-pressed={keepMounted}
          onClick={() => setKeepMounted((value) => !value)}
        >
          Keep mounted: {keepMounted ? "on" : "off"}
        </Button>
      </div>
      <div className="flex flex-wrap gap-1" role="group" aria-label="Presence effect">
        {(["fade", "slide", "scale", "none"] as Effect[]).map((name) => (
          <Button key={name} size="sm" variant={effect === name ? "default" : "ghost"} aria-pressed={effect === name} onClick={() => setEffect(name)}>
            {name}
          </Button>
        ))}
      </div>
      <div className="min-h-28 rounded-lg border border-dashed border-border/35 bg-muted/30 p-3">
        <Presence
          present={present}
          effect={effect}
          duration={240}
          keepMounted={keepMounted}
          onEnterComplete={() => setLog("Entered")}
          onExitComplete={() => setLog(keepMounted ? "Exited (kept mounted)" : "Exited and unmounted")}
        >
          <div className="grid gap-1 rounded-lg border border-border/35 bg-card p-4">
            <p className="text-sm font-normal text-foreground">Presence panel</p>
            <p className="text-sm font-normal text-muted-foreground">
              Exit animates out before unmount - no abrupt disappearance.
            </p>
          </div>
        </Presence>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {log.toUpperCase()}
      </p>
    </div>
  )
}
