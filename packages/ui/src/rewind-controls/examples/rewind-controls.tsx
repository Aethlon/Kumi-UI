import * as React from "react"

import { RewindControls } from "@kumi/ui/rewind-controls"
import type { RewindStep } from "@kumi/ui/rewind-controls"

const STEPS: RewindStep[] = [
  { id: "s1", label: "Plan approved", time: "00:01:12" },
  { id: "s2", label: "Files mapped", time: "00:03:40" },
  { id: "s3", label: "First patch applied", time: "00:06:05" },
  { id: "s4", label: "Tests run", time: "00:07:48" },
  { id: "s5", label: "Review requested", time: "00:09:31" },
]

export default function RewindControlsDemo() {
  const [index, setIndex] = React.useState(1)
  const [log, setLog] = React.useState("At step 2 — Files mapped.")
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <RewindControls
        steps={STEPS}
        value={index}
        onChange={(i, step) => { setIndex(i); setLog(`Scrubbed to step ${i + 1} — ${step.label}.`) }}
        onRewind={(_i, step) => setLog(`Rewound run to ${step.id} (${step.label}).`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
