import { MeteringChart } from "@kumi/ui/metering-chart"

export default function MeteringChartDemo() {
  return (
    <MeteringChart
      days={[
        { label: "M", units: 42 },
        { label: "T", units: 58 },
        { label: "W", units: 49 },
        { label: "T", units: 71 },
        { label: "F", units: 64 },
        { label: "S", units: 39 },
        { label: "NOW", units: 52, live: true },
      ]}
    />
  )
}
