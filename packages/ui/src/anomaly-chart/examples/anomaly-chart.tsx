import { AnomalyChart } from "@kumi/ui/anomaly-chart"

export default function AnomalyChartDemo() {
  return (
    <div className="w-full max-w-xl">
      <AnomalyChart
        title="Latency by minute"
        unit="ms"
        data={[
          { label: "12:00", value: 118 },
          { label: "12:05", value: 124 },
          { label: "12:10", value: 112 },
          { label: "12:15", value: 131 },
          { label: "12:20", value: 486, anomaly: true, note: "Spike coincides with the registry rebuild." },
          { label: "12:25", value: 126 },
          { label: "12:30", value: 119 },
          { label: "12:35", value: 402, anomaly: true, note: "Second spike; cache cold after restart." },
          { label: "12:40", value: 121 },
        ]}
      />
    </div>
  )
}
