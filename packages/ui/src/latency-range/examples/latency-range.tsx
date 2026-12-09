import { LatencyRange } from "@kumi/ui/latency-range"

export default function LatencyRangeDemo() {
  return (
    <LatencyRange
      targetP95={850}
      buckets={[
        { hour: "04:00", p50: 210, p95: 540 },
        { hour: "05:00", p50: 230, p95: 620 },
        { hour: "06:00", p50: 260, p95: 710 },
        { hour: "07:00", p50: 340, p95: 1020 },
        { hour: "08:00", p50: 290, p95: 890 },
        { hour: "09:00", p50: 220, p95: 580 },
        { hour: "10:00", p50: 205, p95: 510 },
      ]}
    />
  )
}
