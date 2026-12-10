import * as React from "react"

import { Checkbox } from "@kumi/ui/checkbox"
import { DrawerBottom } from "@kumi/ui/drawer-bottom"

export default function DrawerBottomExample() {
  const [paused, setPaused] = React.useState(false)

  return (
    <DrawerBottom
      title="Relay actions"
      description="Actions apply to RELAY-0420 immediately."
      meta="REL-0420 / ready"
    >
      <div className="grid gap-3">
        <label className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg px-1 text-sm font-normal text-foreground">
          <Checkbox
            checked={paused}
            onCheckedChange={(next) => setPaused(Boolean(next))}
          />
          Pause reporting
        </label>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          STATUS / {paused ? "PAUSED" : "ACTIVE"}
        </p>
        <p className="text-muted-foreground">
          Pause reporting, drain the buffer, or remove the relay from the
          active roster.
        </p>
      </div>
    </DrawerBottom>
  )
}
