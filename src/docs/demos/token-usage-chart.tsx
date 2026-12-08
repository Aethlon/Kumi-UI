import { TokenUsageChart } from "@/components/ui/token-usage-chart"

export default function TokenUsageChartDemo() {
  return (
    <TokenUsageChart
      data={[
        { label: "MON", tokens: 48200 },
        { label: "TUE", tokens: 61900 },
        { label: "WED", tokens: 95400 },
        { label: "THU", tokens: 88300 },
        { label: "FRI", tokens: 112800 },
      ]}
    />
  )
}
