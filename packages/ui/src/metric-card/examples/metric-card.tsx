import { MetricCard } from "@kumi/ui/metric-card"
import { useDemoValues } from "@kumi/ui/playground"

type MetricCardValues = { trend: "up" | "down" | "flat"; live: boolean }

export default function MetricCardDemo() {
  const v = useDemoValues<MetricCardValues>("metric-card")

  return (
    <div className="w-full max-w-sm">
      <MetricCard
        label="Uptime"
        value="99.2%"
        delta={v.trend === "down" ? "-0.2%" : "+0.4%"}
        trend={v.trend}
        live={v.live}
      />
    </div>
  )
}
