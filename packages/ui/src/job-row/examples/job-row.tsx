import * as React from "react"

import { JobRow } from "@kumi/ui/job-row"
import type { JobRowStatus } from "@kumi/ui/job-row"

function JobRowExample() {
  const [status, setStatus] = React.useState<JobRowStatus>("failed")
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <JobRow
        name="Nightly warehouse import"
        jobId="#J-4821"
        status={status}
        duration="04:12"
        onRetry={() => {
          setStatus("queued")
          setLast("retry queued")
        }}
        onSelect={() => setLast("selected")}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST CHANGE / {last.toUpperCase()} · STATUS / {status.toUpperCase()}
      </p>
    </div>
  )
}

export { JobRowExample }
export default JobRowExample
