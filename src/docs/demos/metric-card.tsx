import { MetricCard } from "@/components/ui/metric-card"

export default function MetricCardDemo() {
  return (
    <div className="grid max-w-lg gap-4 sm:grid-cols-2">
      <MetricCard label="Uptime" value="99.2%" delta="+0.4%" trend="up" />
      <MetricCard label="Active runs" value="12" live />
    </div>
  )
}
