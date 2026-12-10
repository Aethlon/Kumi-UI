import * as React from "react"

import { JumpToMessage, type JumpTarget } from "@kumi/ui/jump-to-message"

const TARGETS: JumpTarget[] = [
  { id: "m1", label: "Priya — Cutover is Friday 16:00 UTC", meta: "08:42" },
  { id: "m2", label: "Marcus — Backfill finished in EU", meta: "09:01" },
  { id: "m3", label: "You — Move the freeze to Wednesday?", meta: "09:05" },
  { id: "m4", label: "Agent — Staging resets nightly", meta: "07:15" },
]

export function JumpToMessageExample() {
  const [readout, setReadout] = React.useState<string>("No jump yet")

  return (
    <div className="flex w-full max-w-xl flex-col items-start gap-3">
      <JumpToMessage
        targets={TARGETS}
        onJump={(target) => setReadout(`Jump requested: ${target.label}`)}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {readout}
      </p>
    </div>
  )
}

export default JumpToMessageExample
