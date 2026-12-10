import { useState } from "react"

import { Button } from "@kumi/ui/button"
import { ToolCallDetail } from "@kumi/ui/tool-call-detail"

type Status = "complete" | "running" | "error"

export function ToolCallDetailExample() {
  const [status, setStatus] = useState<Status>("complete")
  return (
    <div className="grid w-full max-w-md gap-3">
      <ToolCallDetail
        name="fetch_telemetry"
        status={status}
        duration={status === "running" ? "1.2s" : "0.4s"}
        toolCallId="call_9F2"
        tokens={1240}
        costLabel="$0.004"
        argsEntries={{ relay: "RELAY-0420", window: "15m", limit: 250 }}
        args={'{\n  "relay": "RELAY-0420",\n  "window": "15m"\n}'}
        result={
          status === "error"
            ? '{\n  "error": "relay_unreachable"\n}'
            : '{\n  "uptime": "99.2%",\n  "throttle": 62\n}'
        }
      />
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant={status === "complete" ? "secondary" : "ghost"} onClick={() => setStatus("complete")}>Complete</Button>
        <Button type="button" size="sm" variant={status === "running" ? "secondary" : "ghost"} onClick={() => setStatus("running")}>Running</Button>
        <Button type="button" size="sm" variant={status === "error" ? "secondary" : "ghost"} onClick={() => setStatus("error")}>Error</Button>
      </div>
    </div>
  )
}
