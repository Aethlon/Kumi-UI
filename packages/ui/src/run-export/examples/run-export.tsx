import * as React from "react"

import { RunExport, type RunExportFormat } from "@kumi/ui/run-export"

export default function RunExportDemo() {
  const [last, setLast] = React.useState<RunExportFormat | "none">("none")
  const [copies, setCopies] = React.useState(0)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <RunExport
        runId="RUN-0420"
        onExport={(format) => setLast(format)}
        onCopy={() => setCopies((n) => n + 1)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase tabular-nums">
        LAST EXPORT / {last} · COPIES {copies}
      </p>
    </div>
  )
}
