import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ToolMessage, type ToolMessageStatus } from "@kumi/ui/tool-message"

const STATUSES: ToolMessageStatus[] = ["running", "done", "error"]

export default function ToolMessageExample() {
  const [status, setStatus] = React.useState<ToolMessageStatus>("done")

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <ToolMessage toolName="search_docs" status={status} time="08:41">
        12 hits in 84ms · top hit: relay-heartbeat.md
      </ToolMessage>
      <div className="flex flex-wrap items-center gap-1.5 px-1" role="group" aria-label="Tool status">
        {STATUSES.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={value === status ? "secondary" : "ghost"}
            aria-pressed={value === status}
            onClick={() => setStatus(value)}
          >
            {value}
          </Button>
        ))}
      </div>
    </div>
  )
}
