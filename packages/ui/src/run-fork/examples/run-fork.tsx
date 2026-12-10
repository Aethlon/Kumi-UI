import * as React from "react"

import { RunFork } from "@kumi/ui/run-fork"

export default function RunForkDemo() {
  const [log, setLog] = React.useState("Nothing forked yet — the original run is untouched.")
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <RunFork
        sourceLabel="Settings consolidation"
        sourceBranch="main"
        sourceCheckpoint="cp_42"
        defaultBranchName="settings-alt-layout"
        onFork={(name) => setLog(`Forking ${name} from cp_42…`)}
        onForked={(name) => setLog(`Forked ${name} — it now runs independently.`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
