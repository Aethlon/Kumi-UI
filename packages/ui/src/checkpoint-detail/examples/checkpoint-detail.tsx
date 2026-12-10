import * as React from "react"

import { CheckpointDetail } from "@kumi/ui/checkpoint-detail"

const CHECKPOINTS = [
  { id: "cp_42", label: "First patch applied", time: "00:06:05", step: 7, branch: "main", author: "Atlas", authorRole: "Lead agent", note: "Tests passing except theme snapshots.", filesChanged: 14, tokens: "48.2k" },
  { id: "cp_44", label: "Review requested", time: "00:09:31", step: 9, branch: "beta-try", author: "Bea", authorRole: "UI agent", note: "Branched for a UI pass on the new cards.", filesChanged: 6, tokens: "61.7k" },
]

export default function CheckpointDetailDemo() {
  const [index, setIndex] = React.useState(0)
  const [log, setLog] = React.useState("Inspecting cp_42.")
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a checkpoint">
        {CHECKPOINTS.map((cp, i) => (
          <button
            key={cp.id}
            type="button"
            aria-pressed={i === index}
            onClick={() => { setIndex(i); setLog(`Inspecting ${cp.id}.`) }}
            className="min-h-10 rounded-lg border border-border/35 bg-muted/40 px-3 font-dotmatrix text-xs text-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-8"
          >
            {cp.id}
          </button>
        ))}
      </div>
      <CheckpointDetail checkpoint={CHECKPOINTS[index]} onRestore={(id) => setLog(`Restoring ${id}…`)} />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
