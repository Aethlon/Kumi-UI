import * as React from "react"

import { Button } from "@kumi/ui/button"
import { LogRow } from "@kumi/ui/log-row"

export default function LogRowExample() {
  const [highlight, setHighlight] = React.useState(true)

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Log row options">
        <Button
          type="button"
          size="sm"
          variant={highlight ? "default" : "secondary"}
          aria-pressed={highlight}
          onClick={() => setHighlight(true)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Highlight on
        </Button>
        <Button
          type="button"
          size="sm"
          variant={!highlight ? "default" : "secondary"}
          aria-pressed={!highlight}
          onClick={() => setHighlight(false)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Highlight off
        </Button>
      </div>
      <div className="rounded-2xl border border-border/35 bg-card p-2">
        <LogRow time="08:42:01" level="info" message="cache warmup finished in 84ms" highlight={highlight ? "warmup" : undefined} />
        <LogRow time="08:42:03" level="warn" message="retrying request to api after timeout" highlight={highlight ? "retry" : undefined} />
        <LogRow time="08:42:04" level="error" message="retry budget exhausted for worker-3" highlight={highlight ? "retry" : undefined} wrap />
        <LogRow time="08:42:06" level="success" message="deployed build 1.4.2 to production" />
        <LogRow time="08:42:07" level="debug" message="heartbeat ack in 3ms" />
      </div>
    </div>
  )
}
