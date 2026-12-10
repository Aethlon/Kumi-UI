import * as React from "react"

import { Button } from "@kumi/ui/button"
import { Panel } from "@kumi/ui/panel"

export default function PanelExample() {
  const [paused, setPaused] = React.useState(false)

  return (
    <Panel
      title="Relay RELAY-0420"
      description="Reporting every second from ingest-01."
      meta={paused ? "REL-0420 / paused" : "REL-0420 / live"}
      actions={
        <Button
          variant="outline"
          size="sm"
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? "Resume" : "Pause"}
        </Button>
      }
      footer={
        <p className="font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          Uptime / 99.2%
        </p>
      }
    >
      <p className="text-muted-foreground">
        Throughput is steady and the buffer is empty.
      </p>
    </Panel>
  )
}
