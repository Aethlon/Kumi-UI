import * as React from "react"

import { RunClone } from "@kumi/ui/run-clone"

export default function RunCloneDemo() {
  const [last, setLast] = React.useState("none")
  const [clones, setClones] = React.useState(0)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <RunClone
        runId="RUN-0420"
        onClone={(name) => {
          setLast(name)
          setClones((n) => n + 1)
        }}
      />
      <p aria-live="polite" className="min-w-0 truncate font-dotmatrix text-xs text-muted-foreground">
        LAST CLONE / {last.toUpperCase()} · CLONES {clones}
      </p>
    </div>
  )
}
