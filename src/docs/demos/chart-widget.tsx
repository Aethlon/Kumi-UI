import { ChartWidget } from "@/components/ui/chart-widget"

export default function ChartWidgetDemo() {
  return (
    <ChartWidget
      title="Runs per minute"
      data={[42, 45, 43, 48, 52, 50, 55, 58, 56, 61]}
      intervalMs={2000}
      maxPoints={24}
    />
  )
}
