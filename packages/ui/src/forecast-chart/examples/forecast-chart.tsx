import { ForecastChart } from "@kumi/ui/forecast-chart"

export default function ForecastChartDemo() {
  return (
    <div className="w-full max-w-xl">
      <ForecastChart
        title="Daily mentions"
        unit="mentions"
        actual={[
          { label: "Mon", value: 42 },
          { label: "Tue", value: 58 },
          { label: "Wed", value: 51 },
          { label: "Thu", value: 84 },
        ]}
        forecast={[
          { label: "Fri", value: 76, lower: 61, upper: 92 },
          { label: "Sat", value: 44, lower: 31, upper: 59 },
          { label: "Sun", value: 52, lower: 36, upper: 71 },
        ]}
      />
    </div>
  )
}
