import { MetricCorrelation } from "@kumi/ui/metric-correlation"

export function MetricCorrelationExample() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      <MetricCorrelation />
      <MetricCorrelation
        title="Cache behaviour"
        variant="plain"
        pairs={[
          { id: "hit-latency", left: "cache hit rate", right: "p95 latency", r: -0.72, samples: "N=2,048" },
          { id: "hit-errors", left: "cache hit rate", right: "error rate", r: -0.31 },
        ]}
      />
    </div>
  )
}

export default MetricCorrelationExample
