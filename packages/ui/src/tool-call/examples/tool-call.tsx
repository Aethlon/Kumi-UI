import { ToolCall } from "@kumi/ui/tool-call"
import { useDemoValues } from "@kumi/ui/playground"

type ToolCallValues = {
  status: "running" | "complete" | "error" | "pending"
}

export default function ToolCallDemo() {
  const v = useDemoValues<ToolCallValues>("tool-call")

  return (
    <div className="grid w-full max-w-md gap-2">
      <ToolCall
        name="fetch_telemetry"
        status={v.status}
        duration={
          v.status === "running"
            ? "1.2s"
            : v.status === "pending"
              ? undefined
              : "0.4s"
        }
        defaultOpen={v.status !== "pending"}
        args='{\n  "relay": "RELAY-0420",\n  "window": "15m"\n}'
        result={
          v.status === "error"
            ? '{\n  "error": "relay_unreachable"\n}'
            : '{\n  "uptime": "99.2%",\n  "throttle": 62\n}'
        }
      />
    </div>
  )
}
