import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PerfCard, type PerfCardMetric } from "@kumi/ui/perf-card"

const INITIAL: PerfCardMetric[] = [
  { id: "lcp", label: "Largest Contentful Paint", score: 92, value: "1.9 s" },
  { id: "cls", label: "Cumulative Layout Shift", score: 96, value: "0.02" },
  { id: "inp", label: "Interaction to Next Paint", score: 78, value: "210 ms" },
  { id: "ttfb", label: "Time to First Byte", score: 88, value: "0.6 s" },
]

export default function PerfCardExample() {
  const [metrics, setMetrics] = React.useState<PerfCardMetric[]>(INITIAL)

  const shift = (delta: number) => {
    setMetrics((prev) =>
      prev.map((metric, index) =>
        index === 0
          ? { ...metric, score: Math.min(100, Math.max(0, metric.score + delta)) }
          : metric,
      ),
    )
  }

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-3">
      <PerfCard
        title="Performance"
        url="kumi.dev/docs"
        measuredAt="08:42"
        metrics={metrics}
      />
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="outline" onClick={() => shift(4)}>
          Speed up LCP
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => shift(-18)}>
          Slow down LCP
        </Button>
      </div>
    </div>
  )
}
