import { ConfidenceChart } from "@kumi/ui/confidence-chart"

export default function ConfidenceChartDemo() {
  return (
    <div className="w-full max-w-xl">
      <ConfidenceChart
        title="Model score by run"
        unit="score"
        data={[
          { label: "Run 1", mean: 0.81, lower: 0.76, upper: 0.86 },
          { label: "Run 2", mean: 0.78, lower: 0.71, upper: 0.85 },
          { label: "Run 3", mean: 0.84, lower: 0.8, upper: 0.88 },
          { label: "Run 4", mean: 0.69, lower: 0.56, upper: 0.82 },
          { label: "Run 5", mean: 0.88, lower: 0.84, upper: 0.92 },
          { label: "Run 6", mean: 0.86, lower: 0.79, upper: 0.93 },
        ]}
      />
    </div>
  )
}
