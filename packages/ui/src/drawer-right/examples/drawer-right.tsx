import * as React from "react"

import { DrawerRight } from "@kumi/ui/drawer-right"
import { Switch } from "@kumi/ui/switch"

export default function DrawerRightExample() {
  const [live, setLive] = React.useState(true)

  return (
    <DrawerRight
      title="Relay inspector"
      description="Live state for the selected relay channel."
      meta="REL-0420 / active"
    >
      <div className="grid gap-3">
        <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-1 text-sm font-normal text-foreground">
          Live updates
          <Switch checked={live} onCheckedChange={setLive} />
        </label>
        <div className="grid gap-1 font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          <p>ID / RELAY-0420</p>
          <p>State / Active</p>
          <p>Throttle / 62%</p>
          <p>Stream / {live ? "Subscribed" : "Paused"}</p>
          <p>Last seen / 08:41:32</p>
        </div>
      </div>
    </DrawerRight>
  )
}
