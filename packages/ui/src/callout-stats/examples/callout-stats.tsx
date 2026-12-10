import { useState } from "react"

import { CalloutStats } from "@kumi/ui/callout-stats"
import { Button } from "@kumi/ui/button"

import type { CalloutStat } from "../callout-stats.types"

const PERIODS: Record<string, CalloutStat[]> = {
  quarter: [
    { id: "rev", label: "Revenue", value: 4.2, unit: "M USD", delta: "+8.2%", deltaDirection: "up", caption: "vs. previous quarter" },
    { id: "users", label: "Active users", value: 28410, delta: "+3.1%", deltaDirection: "up", caption: "30-day actives" },
    { id: "churn", label: "Churn", value: 1.9, unit: "%", delta: "-0.4%", deltaDirection: "down", caption: "vs. previous quarter" },
  ],
  month: [
    { id: "rev", label: "Revenue", value: 1.4, unit: "M USD", delta: "+2.0%", deltaDirection: "up", caption: "vs. previous month" },
    { id: "users", label: "Active users", value: 9612, delta: "+0.8%", deltaDirection: "up", caption: "30-day actives" },
    { id: "churn", label: "Churn", value: 2.1, unit: "%", delta: "+0.2%", deltaDirection: "up", caption: "vs. previous month" },
  ],
}

export default function CalloutStatsDemo() {
  const [period, setPeriod] = useState<keyof typeof PERIODS>("quarter")

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <CalloutStats ariaLabel="Headline numbers" stats={PERIODS[period]} />
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant={period === "quarter" ? "secondary" : "ghost"}
          aria-pressed={period === "quarter"}
          onClick={() => setPeriod("quarter")}
        >
          This quarter
        </Button>
        <Button
          type="button"
          size="sm"
          variant={period === "month" ? "secondary" : "ghost"}
          aria-pressed={period === "month"}
          onClick={() => setPeriod("month")}
        >
          This month
        </Button>
      </div>
    </div>
  )
}
