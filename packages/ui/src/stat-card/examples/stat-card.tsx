import { StatCard } from "@kumi/ui/stat-card"

export default function StatCardDemo() {
  return (
    <StatCard
      label="Agent throughput"
      value="1,284"
      delta="+14.2%"
      trend="up"
      points={[4, 6, 5, 8, 7, 10, 12, 14]}
    />
  )
}
