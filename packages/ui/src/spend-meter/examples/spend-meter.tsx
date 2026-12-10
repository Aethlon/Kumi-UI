import { useState } from "react"

import { Button } from "@kumi/ui/button"
import { SpendMeter } from "@kumi/ui/spend-meter"

export function SpendMeterExample() {
  const [today, setToday] = useState(18.4)
  const [buckets, setBuckets] = useState<number[]>([2.1, 4.8, 1.2, 6.4, 3.9])

  function addRun() {
    setToday((v) => Math.round((v + 2.4) * 100) / 100)
    setBuckets((prev) => {
      const next = [...prev]
      next[next.length - 1] = Math.round(((next[next.length - 1] ?? 0) + 2.4) * 100) / 100
      return next
    })
  }

  return (
    <div className="grid w-full max-w-md gap-3">
      <SpendMeter todaySpend={today} dailyLimit={25} yesterdaySpend={14.2} buckets={buckets} />
      <div>
        <Button type="button" variant="outline" size="sm" onClick={addRun}>
          Add run · $2.40
        </Button>
      </div>
      <SpendMeter label="Yesterday (no buckets)" todaySpend={14.2} dailyLimit={25} yesterdaySpend={14.2} />
    </div>
  )
}
