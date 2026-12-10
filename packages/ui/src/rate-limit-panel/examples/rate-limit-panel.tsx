import { useState } from "react"

import { Button } from "@kumi/ui/button"
import { RateLimitPanel } from "@kumi/ui/rate-limit-panel"

export function RateLimitPanelExample() {
  const [used, setUsed] = useState(42)
  return (
    <div className="grid w-full max-w-md gap-3">
      <RateLimitPanel
        limits={[
          { id: "rpm", label: "Requests / min", used, limit: 60, unit: "req", resetSeconds: 38, windowLabel: "1m window" },
          { id: "tpm", label: "Tokens / min", used: used * 1800, limit: 100_000, unit: "tok", resetSeconds: 38, windowLabel: "1m window" },
        ]}
      />
      <div>
        <Button type="button" variant="outline" size="sm" onClick={() => setUsed((v) => Math.min(60, v + 9))}>
          Simulate burst
        </Button>
      </div>
    </div>
  )
}
