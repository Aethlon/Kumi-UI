import { useState } from "react"

import { ToolTraceRow } from "@kumi/ui/tool-trace-row"

export function ToolTraceRowExample() {
  const [selected, setSelected] = useState("fetch_telemetry")
  return (
    <div className="grid w-full max-w-md gap-2">
      <ToolTraceRow name="plan_query" status="complete" durationMs={120} startedAt="08:42:08" tokens={310} selected={selected === "plan_query"} onSelect={setSelected} />
      <ToolTraceRow name="fetch_telemetry" status="running" durationMs={1240} startedAt="08:42:11" tokens={1240} selected={selected === "fetch_telemetry"} onSelect={setSelected} />
      <ToolTraceRow name="vector_search" status="complete" durationMs={812} startedAt="08:42:12" tokens={860} selected={selected === "vector_search"} onSelect={setSelected} />
      <ToolTraceRow name="deploy_relay" status="pending" startedAt="08:42:15" selected={selected === "deploy_relay"} onSelect={setSelected} />
    </div>
  )
}
