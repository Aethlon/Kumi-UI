import { ToolCall } from "@/components/ui/tool-call"

export default function ToolCallDemo() {
  return (
    <div className="grid gap-2">
      <ToolCall
        name="fetch_telemetry"
        status="complete"
        duration="0.4s"
        defaultOpen
        args='{\n  "relay": "RELAY-0420",\n  "window": "15m"\n}'
        result='{\n  "uptime": "99.2%",\n  "throttle": 62\n}'
      />
      <ToolCall name="vector_search" status="running" duration="1.2s" />
    </div>
  )
}
