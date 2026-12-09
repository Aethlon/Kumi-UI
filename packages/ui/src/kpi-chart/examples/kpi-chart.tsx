import { KpiChart } from "@kumi/ui/kpi-chart"

export default function KpiChartDemo() {
  return (
    <KpiChart
      points={[
        { label: "Mon", current: 1820, previous: 1640 },
        { label: "Tue", current: 2140, previous: 1790 },
        { label: "Wed", current: 2490, previous: 1920 },
        { label: "Thu", current: 2380, previous: 2050 },
        { label: "Fri", current: 2910, previous: 2210 },
        { label: "Sat", current: 3120, previous: 2420 },
        { label: "Sun", current: 3480, previous: 2680 },
      ]}
    />
  )
}
