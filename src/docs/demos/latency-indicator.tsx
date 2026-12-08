import { LatencyIndicator } from "@/components/ui/latency-indicator"

export default function LatencyIndicatorDemo() {
  return (
    <LatencyIndicator
      p50={182}
      p95={640}
      series={[140, 165, 150, 190, 175, 210, 168, 182, 195, 640, 172, 188, 160, 205, 176, 184]}
    />
  )
}
