import { StatDelta } from "@kumi/ui/stat-delta"

export default function StatDeltaDemo() {
  return (
    <dl className="flex w-full max-w-sm flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4">
      <StatDelta label="Active users" value="48,210" delta={12.4} caption="30D" variant="divider" />
      <StatDelta label="Churn rate" value="1.8%" delta={-8.2} invertPolarity caption="30D" variant="divider" />
      <StatDelta label="p95 latency" value="184ms" delta={-12.1} invertPolarity caption="7D" variant="divider" />
      <StatDelta label="Failed deploys" value="3" delta={50} caption="7D" />
    </dl>
  )
}
