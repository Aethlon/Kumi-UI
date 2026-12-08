import { FunnelChart } from "@/components/ui/funnel-chart"

export default function FunnelChartDemo() {
  return (
    <FunnelChart
      stages={[
        { label: "Visits", value: 12000 },
        { label: "Signups", value: 4800 },
        { label: "Activated", value: 2150 },
        { label: "Paid", value: 640 },
      ]}
    />
  )
}
