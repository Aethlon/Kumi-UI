import * as React from "react"

import { CronCard } from "@kumi/ui/cron-card"

export default function CronCardExample() {
  const [enabled, setEnabled] = React.useState(true)
  const next = React.useMemo(() => {
    const date = new Date()
    date.setHours(9, 0, 0, 0)
    if (date.getTime() <= Date.now()) date.setDate(date.getDate() + 1)
    return date
  }, [])

  return (
    <CronCard
      label="nightly-report"
      expression="0 9 * * 1-5"
      human="Weekdays at 09:00"
      nextRun={next}
      lastRun="2026-01-14T09:00:00"
      enabled={enabled}
      onToggle={setEnabled}
    />
  )
}
