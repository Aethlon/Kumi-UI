import { Gauge } from "@/components/ui/gauge"

export default function GaugeDemo() {
  return (
    <div className="flex flex-wrap gap-8">
      <Gauge value={72} label="Uptime" />
      <Gauge value={38} label="Throttle" />
    </div>
  )
}
