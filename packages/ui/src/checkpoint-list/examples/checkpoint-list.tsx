import * as React from "react"

import { CheckpointList } from "@kumi/ui/checkpoint-list"

export default function CheckpointListDemo() {
  const [log, setLog] = React.useState("Latest checkpoint selected.")
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <CheckpointList
        checkpoints={[
          { id: "cp1", label: "Plan approved", time: "00:01:12", step: 1, kind: "milestone", note: "Scope locked to settings consolidation." },
          { id: "cp2", label: "Files mapped", time: "00:03:40", step: 4, note: "14 files touched across 3 packages." },
          { id: "cp3", label: "First patch applied", time: "00:06:05", step: 7, kind: "auto", note: "Tests passing except theme snapshots." },
          { id: "cp4", label: "Review requested", time: "00:09:31", step: 9, kind: "manual", note: "Branched for a UI pass on the new cards." },
        ]}
        onSelect={(id) => setLog(`Selected ${id}.`)}
        onRestore={(id) => setLog(`Restoring run to ${id}…`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
