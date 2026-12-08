import { ChartArtifact } from "@/components/ui/chart-artifact"

export default function ChartArtifactDemo() {
  return (
    <div className="flex w-full flex-col gap-4">
      <ChartArtifact
        title="Weekly active relays"
        version="V2"
        kind="bar"
        data={[
          { label: "MON", value: 118 },
          { label: "TUE", value: 134 },
          { label: "WED", value: 129 },
          { label: "THU", value: 147 },
          { label: "FRI", value: 162 },
          { label: "SAT", value: 158 },
          { label: "SUN", value: 171 },
        ]}
      />
      <ChartArtifact
        title="Latency p95 by hour"
        kind="line"
        data={[
          { label: "00", value: 182 },
          { label: "04", value: 164 },
          { label: "08", value: 171 },
          { label: "12", value: 205 },
          { label: "16", value: 198 },
          { label: "20", value: 176 },
        ]}
      />
    </div>
  )
}
