import * as React from "react"

import { Switch } from "@kumi/ui/switch"
import { FloatingPanel } from "@kumi/ui/floating-panel"

export default function FloatingPanelExample() {
  const [pinned, setPinned] = React.useState(true)

  return (
    <FloatingPanel
      title="Relay RELAY-0420"
      description="Live summary while you keep working."
      meta="REL-0420 / live"
      corner="bottom-right"
      footer={
        <p className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          62% throttle / 1s sampling
        </p>
      }
    >
      <div className="grid gap-3">
        <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-1 text-sm font-normal text-foreground">
          Pin above content
          <Switch checked={pinned} onCheckedChange={setPinned} />
        </label>
        <p className="text-muted-foreground">
          The page behind this panel stays interactive.
        </p>
        <p className="font-dotmatrix text-xs text-muted-foreground uppercase">
          Placement / {pinned ? "pinned" : "floating"}
        </p>
      </div>
    </FloatingPanel>
  )
}
