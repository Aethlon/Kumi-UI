import * as React from "react"

import { TooltipCard } from "@kumi/ui/tooltip-card"
import { Button } from "@kumi/ui/button"

export default function TooltipCardDemo() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="flex w-full min-w-0 flex-wrap items-center gap-3">
      <TooltipCard
        title="Relay 0420"
        meta="RELAY-0420 / ACTIVE / 62%"
        description="Primary telemetry relay for channel 7. Last seen moments ago."
        actions={[
          { id: "open", label: "Open relay" },
          { id: "mute", label: "Mute", variant: "ghost" },
        ]}
        onAction={(id) => setLast(id)}
      >
        <Button variant="outline" size="sm">
          <span className="font-dotmatrix text-xs">RELAY-0420</span>
        </Button>
      </TooltipCard>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
