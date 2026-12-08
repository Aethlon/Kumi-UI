import { Stat } from "@/components/ui/stat"

export default function StatDemo() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      <Stat label="Uptime" value="99.2%" delta="+0.4%" trend="up" />
      <Stat label="Latency" value="42ms" delta="+3ms" trend="down" />
      <Stat label="Active runs" value="12" live />
    </div>
  )
}
