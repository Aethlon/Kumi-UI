import * as React from "react"

import { ResponseCard } from "@kumi/ui/response-card"

export default function ResponseCardDemo() {
  const [copied, setCopied] = React.useState(false)
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <ResponseCard
        status={201}
        statusText="Created"
        durationMs={212}
        sizeBytes={640}
        headers={[
          { name: "content-type", value: "application/json" },
          { name: "x-request-id", value: "req_8f2ka91" },
        ]}
        body={'{\n  "id": "ord_42",\n  "status": "pending",\n  "totalCents": 12900\n}'}
        onCopy={() => setCopied(true)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {copied ? "BODY COPIED TO CLIPBOARD" : "SWITCH TO HEADERS, THEN COPY THE BODY"}
      </p>
    </div>
  )
}
