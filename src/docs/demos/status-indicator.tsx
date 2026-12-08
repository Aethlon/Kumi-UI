import { StatusIndicator } from "@/components/ui/status-indicator"

export default function StatusIndicatorDemo() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <StatusIndicator status="online" />
      <StatusIndicator status="running" />
      <StatusIndicator status="paused" />
      <StatusIndicator status="error" />
      <StatusIndicator status="offline" />
    </div>
  )
}
