import * as React from "react"

import { ParentRunLink } from "@kumi/ui/parent-run-link"

export default function ParentRunLinkExample() {
  const [visits, setVisits] = React.useState(0)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ParentRunLink
        parentName="Orchestrator"
        parentRunId="A100"
        parentStatus="running"
        task="Ship the settings consolidation"
        elapsed="08:42"
        onOpen={() => setVisits((value) => value + 1)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        NAVIGATED TO RUN #A100 × {visits}
      </p>
    </div>
  )
}
