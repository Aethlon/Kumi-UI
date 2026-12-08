import { ToolResultCard } from "@/components/ui/tool-result-card"

export default function ToolResultCardDemo() {
  return (
    <ToolResultCard
      title="fetch_telemetry"
      duration="0.4s"
      output={'{\n  "relay": "RELAY-0420",\n  "uptime": "99.2%",\n  "throttle": 62,\n  "frames": 128\n}'}
    />
  )
}
