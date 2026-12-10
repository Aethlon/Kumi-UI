import * as React from "react"

import { ReportCard } from "@kumi/ui/report-card"

export default function ReportCardExample() {
  const [opened, setOpened] = React.useState(0)
  const [downloaded, setDownloaded] = React.useState(0)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ReportCard
        title="Q3 revenue audit"
        description="Reconciled against billing exports and the general ledger."
        kind="audit"
        status="ready"
        meta={["Finance", "Updated Thu 17:00", "12 pages"]}
        onOpen={() => setOpened((value) => value + 1)}
        onDownload={() => setDownloaded((value) => value + 1)}
      />
      <ReportCard
        title="Weekly rollup"
        description="Automated rollup of the last seven days."
        kind="report"
        status="processing"
        meta={["Data platform", "Started 08:31"]}
        onOpen={() => setOpened((value) => value + 1)}
        onDownload={() => setDownloaded((value) => value + 1)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Opened: {opened} · Downloaded: {downloaded}
      </p>
    </div>
  )
}
