import { ScatterInsight } from "@kumi/ui/scatter-insight"

export function ScatterInsightExample() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      <ScatterInsight insight="Latency and errors climb together across regions — ap-northeast-1 is the outlier to investigate first." />
      <ScatterInsight
        title="Queue depth vs wait"
        xLabel="QUEUE DEPTH"
        yLabel="WAIT (S)"
        xMax={1000}
        yMax={60}
        showTrendLine={false}
        points={[
          { id: "worker-a", label: "worker-a", x: 120, y: 4 },
          { id: "worker-b", label: "worker-b", x: 380, y: 11 },
          { id: "worker-c", label: "worker-c", x: 640, y: 25, highlight: true },
          { id: "worker-d", label: "worker-d", x: 900, y: 44 },
        ]}
      />
    </div>
  )
}

export default ScatterInsightExample
