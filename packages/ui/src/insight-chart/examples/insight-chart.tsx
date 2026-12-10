import { InsightChart } from "@kumi/ui/insight-chart"

export default function InsightChartDemo() {
  return (
    <div className="w-full max-w-xl">
      <InsightChart
        title="Weekly mentions"
        unit="mentions"
        data={[
          { label: "Mon", value: 42 },
          { label: "Tue", value: 58 },
          { label: "Wed", value: 51 },
          { label: "Thu", value: 84, insight: "Spike after the registry rebuild post.", highlight: true },
          { label: "Fri", value: 66 },
          { label: "Sat", value: 39, insight: "Weekend dip matches the usual pattern." },
          { label: "Sun", value: 47 },
        ]}
      />
    </div>
  )
}
