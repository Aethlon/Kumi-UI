import * as React from "react"

import { ScheduleCard } from "@kumi/ui/schedule-card"

export default function ScheduleCardExample() {
  const [lastRun, setLastRun] = React.useState("08:00")
  const [status, setStatus] = React.useState<"scheduled" | "done">("scheduled")

  const runNow = () => {
    const now = new Date()
    const label = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
    setLastRun(label)
    setStatus("done")
  }

  return (
    <ScheduleCard
      title="nightly-report"
      description="Warehouse export and email"
      nextRun="09:00"
      lastRun={lastRun}
      frequency="Daily · 09:00 UTC"
      status={status}
      entries={[
        { id: "export", label: "export-warehouse", time: "09:00" },
        { id: "email", label: "email-digest", time: "09:15" },
      ]}
      onRunNow={runNow}
    />
  )
}
