import { TrendChart } from "@/components/ui/trend-chart"

export default function TrendChartDemo() {
  return (
    <div className="grid w-full max-w-lg gap-8">
      <TrendChart
        title="Weekly active relays"
        kind="line"
        data={[
          { label: "MON", value: 118 },
          { label: "TUE", value: 126 },
          { label: "WED", value: 141 },
          { label: "THU", value: 138 },
          { label: "FRI", value: 152 },
          { label: "SAT", value: 149 },
          { label: "SUN", value: 161 },
        ]}
        comparison={[110, 119, 124, 131, 136, 140, 145]}
      />
      <TrendChart
        title="Tokens per day"
        kind="area"
        height={160}
        formatValue={(value) => `${(value / 1000).toFixed(0)}K`}
        data={[
          { label: "MON", value: 48200 },
          { label: "TUE", value: 61900 },
          { label: "WED", value: 95400 },
          { label: "THU", value: 88300 },
          { label: "FRI", value: 112800 },
        ]}
      />
      <TrendChart
        title="Runs by day"
        kind="bar"
        height={160}
        data={[
          { label: "MON", value: 34 },
          { label: "TUE", value: 41 },
          { label: "WED", value: 58 },
          { label: "THU", value: 49 },
          { label: "FRI", value: 63 },
        ]}
        comparison={[30, 32, 38, 40, 42]}
      />
    </div>
  )
}
