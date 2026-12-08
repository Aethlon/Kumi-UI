import { LogViewer } from "@/components/ui/log-viewer"

export default function LogViewerDemo() {
  return (
    <LogViewer
      lines={[
        { time: "08:41:32", level: "info", text: "agent run #2048 dispatched" },
        { time: "08:41:40", level: "debug", text: "vector store query latency 41ms" },
        { time: "08:41:43", level: "warn", text: "RELAY-B77C heartbeat missed (1/2)" },
        { time: "08:42:01", level: "error", text: "fetch_telemetry timeout after 2000ms" },
      ]}
    />
  )
}
