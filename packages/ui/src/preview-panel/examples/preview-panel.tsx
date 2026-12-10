import * as React from "react"

import { PreviewPanel } from "@kumi/ui/preview-panel"

export default function PreviewPanelDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex flex-col gap-3">
      <PreviewPanel
        kind="file"
        title="relay-report.pdf"
        url="files.kumi.example/relay-report.pdf"
        description="Weekly relay health report with latency percentiles."
        sizeLabel="2.4 MB"
        modifiedLabel="08:42"
        onOpen={() => setLast("opened")}
        onDownload={() => setLast("downloaded")}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
