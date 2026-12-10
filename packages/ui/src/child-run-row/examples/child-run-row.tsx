import * as React from "react"

import { ChildRunRow } from "@kumi/ui/child-run-row"

export default function ChildRunRowExample() {
  const [opened, setOpened] = React.useState<string | null>(null)

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <ul className="flex flex-col gap-1" aria-label="Nested runs">
        <ChildRunRow name="Orchestrator" task="Ship the settings consolidation" status="running" depth={0} runId="A100" elapsed="08:42" onOpen={() => setOpened("Orchestrator")} />
        <ChildRunRow name="Builder" task="Rewrite the settings panels" status="running" depth={1} runId="A101" progress={62} onOpen={() => setOpened("Builder")} />
        <ChildRunRow name="migrator" task="Port legacy panel stores" status="waiting" depth={2} runId="A103" onOpen={() => setOpened("migrator")} />
        <ChildRunRow name="Reviewer" task="Verify keyboard traversal" status="done" depth={1} runId="A102" elapsed="02:05" onOpen={() => setOpened("Reviewer")} />
      </ul>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        OPENED / {opened ? opened.toUpperCase() : "NONE"}
      </p>
    </div>
  )
}
