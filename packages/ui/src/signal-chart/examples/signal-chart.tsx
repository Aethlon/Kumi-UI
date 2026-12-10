import { SignalChart } from "@kumi/ui/signal-chart"

export default function SignalChartDemo() {
  return (
    <div className="w-full max-w-xl">
      <SignalChart
        title="Confidence drift"
        unit="score"
        threshold={0.7}
        thresholdLabel="Alert at"
        data={[
          { label: "08:00", value: 0.62 },
          { label: "09:00", value: 0.68 },
          { label: "10:00", value: 0.74 },
          { label: "11:00", value: 0.79 },
          { label: "12:00", value: 0.66 },
          { label: "13:00", value: 0.83 },
          { label: "14:00", value: 0.71 },
        ]}
      />
    </div>
  )
}
