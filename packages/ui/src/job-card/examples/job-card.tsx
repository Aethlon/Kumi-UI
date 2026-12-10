import * as React from "react"

import { JobCard } from "@kumi/ui/job-card"
import type { JobCardStatus } from "@kumi/ui/job-card"

function JobCardExample() {
  const [status, setStatus] = React.useState<JobCardStatus>("running")
  const [last, setLast] = React.useState("running")
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <JobCard
        status={status}
        detail={
          status === "running"
            ? "Loading 18,240 of 29,400 rows"
            : status === "cancelled"
              ? "Cancelled by operator"
              : "Queued for retry"
        }
        onCancel={() => {
          setStatus("cancelled")
          setLast("cancelled")
        }}
        onRetry={() => {
          setStatus("queued")
          setLast("retry queued")
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST CHANGE / {last.toUpperCase()}
      </p>
    </div>
  )
}

export { JobCardExample }
export default JobCardExample
