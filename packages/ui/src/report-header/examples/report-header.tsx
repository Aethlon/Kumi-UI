import * as React from "react"

import { ReportHeader } from "@kumi/ui/report-header"

export default function ReportHeaderExample() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <ReportHeader
        title="Q3 revenue audit"
        subtitle="Reconciled against billing exports and the general ledger; two deals carried into Q4 with revised probabilities."
        kind="audit"
        status="ready"
        meta={["Finance — Mina Rao", "Updated Thu 17:00", "Coverage: Jul–Sep"]}
        onShare={() => setLast("Share")}
        onDownload={() => setLast("Download")}
        onPrint={() => setLast("Print")}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Last header action: {last} clicked
      </p>
    </div>
  )
}
