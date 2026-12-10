import { useState } from "react"

import { Button } from "@kumi/ui/button"
import { ToolResultDetail } from "@kumi/ui/tool-result-detail"

export function ToolResultDetailExample() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="grid w-full max-w-md gap-3">
      <ToolResultDetail
        status={failed ? "error" : "complete"}
        duration={failed ? "0.8s" : "0.4s"}
        output={
          failed
            ? `{
  "error": "relay_unreachable",
  "retries": 3
}`
            : `{
  "uptime": "99.2%",
  "throttle": 62
}`
        }
      />
      <div className="flex gap-2">
        <Button type="button" size="sm" variant={failed ? "ghost" : "secondary"} onClick={() => setFailed(false)}>Complete</Button>
        <Button type="button" size="sm" variant={failed ? "secondary" : "ghost"} onClick={() => setFailed(true)}>Error</Button>
      </div>
    </div>
  )
}
