import * as React from "react"

import { Switch } from "@kumi/ui/switch"
import { SlideOver } from "@kumi/ui/slide-over"

export default function SlideOverExample() {
  const [tail, setTail] = React.useState(true)

  return (
    <SlideOver
      title="Relay details"
      description="Configuration snapshot for the selected relay."
      meta="REL-0420 / v3"
    >
      <div className="grid gap-3">
        <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-1 text-sm font-normal text-foreground">
          Live tail
          <Switch checked={tail} onCheckedChange={setTail} />
        </label>
        <div className="grid gap-1 font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          <p>Endpoint / ingest-01</p>
          <p>Retention / 30d</p>
          <p>Sampling / 1s</p>
          <p>Stream / {tail ? "Tailing" : "Paused"}</p>
        </div>
      </div>
    </SlideOver>
  )
}
