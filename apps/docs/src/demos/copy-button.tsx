import * as React from "react"

import { CopyButton } from "@kumi/ui/copy-button"

export default function CopyButtonDemo() {
  const [lastCopied, setLastCopied] = React.useState<string | null>(null)

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <CopyButton
          text="npm install @kumi/ui"
          onCopy={() => setLastCopied("npm install @kumi/ui")}
        />
        <CopyButton
          variant="secondary"
          text="AETHLON-02 / REV 2.4.0"
          onCopy={() => setLastCopied("AETHLON-02 / REV 2.4.0")}
        />
        <CopyButton
          variant="ghost"
          size="sm"
          text="skipped telemetry"
          label="Copy payload"
          copiedLabel="Payload copied"
          onCopy={() => setLastCopied("skipped telemetry")}
        />
        <CopyButton
          variant="outline"
          size="icon"
          text="icon-only copy"
          label=""
          aria-label="Copy snippet"
          onCopy={() => setLastCopied("icon-only copy")}
        />
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        {lastCopied ? `LAST: ${lastCopied}` : "NOTHING COPIED YET"}
      </p>
    </div>
  )
}
