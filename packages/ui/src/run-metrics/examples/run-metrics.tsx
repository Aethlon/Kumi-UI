import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RunMetrics } from "@kumi/ui/run-metrics"

export default function RunMetricsDemo() {
  const [steps, setSteps] = React.useState(12)
  const [tokens, setTokens] = React.useState(48210)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <RunMetrics
        steps={steps}
        tokens={tokens}
        cost={`$${((steps * 0.42) / 100).toFixed(2)}`}
        duration="01:48"
        subtitle="RUN-0420"
      />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setSteps((s) => s + 1)
            setTokens((t) => t + 1840)
          }}
        >
          Simulate step
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            setSteps(12)
            setTokens(48210)
          }}
        >
          Reset
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          STEPS / {steps}
        </p>
      </div>
    </div>
  )
}
