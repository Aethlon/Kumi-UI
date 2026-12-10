import { ToolOutputView } from "@kumi/ui/tool-output-view"

export function ToolOutputViewExample() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <ToolOutputView
        output={`{
  "uptime": "99.2%",
  "throttle": 62,
  "relays": ["RELAY-0420", "RELAY-B77C"]
}`}
      />
      <ToolOutputView title="Stderr" tone="error" output="relay_unreachable: heartbeat missed on RELAY-B77C after 3 retries" />
    </div>
  )
}
