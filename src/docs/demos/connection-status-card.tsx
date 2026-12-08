import { ConnectionStatusCard } from "@/components/ui/connection-status-card"

export default function ConnectionStatusCardDemo() {
  return (
    <div className="grid gap-3">
      <ConnectionStatusCard name="DeepSeek API" status="online" latencyMs={182} detail="V3 ENDPOINT" onReconnect={() => undefined} />
      <ConnectionStatusCard name="MCP · filesystem" status="paused" latencyMs={0} detail="PAUSED BY OPERATOR" />
    </div>
  )
}
