import { useState } from "react"

import { AlertRuleCard } from "@kumi/ui/alert-rule-card"

export function AlertRuleCardExample() {
  const [enabled, setEnabled] = useState(true)
  return (
    <div className="grid w-full max-w-md gap-4">
      <AlertRuleCard
        title="High p95 latency"
        metric="p95 latency"
        operator=">"
        threshold={800}
        unit="ms"
        duration="5m"
        severity="page"
        description="Pages the on-call when checkout latency stays high for five minutes."
        lastTriggered="08:42"
        enabled={enabled}
        onEnabledChange={setEnabled}
      />
      <AlertRuleCard
        title="Low cache hit rate"
        metric="cache hit rate"
        operator="<"
        threshold={90}
        unit="%"
        duration="15m"
        severity="ticket"
        defaultEnabled={false}
        description="Opens a ticket when the cache stops absorbing reads."
      />
    </div>
  )
}

export default AlertRuleCardExample
