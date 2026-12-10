import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RunDiff, type RunDiffFile } from "@kumi/ui/run-diff"

const SEED: RunDiffFile[] = [
  { path: "src/agent/plan.ts", status: "modified", additions: 42, deletions: 9 },
  { path: "src/agent/tools/search.ts", status: "modified", additions: 18, deletions: 31 },
  { path: "src/agent/tools/legacy-fetch.ts", status: "deleted", additions: 0, deletions: 64 },
]

export default function RunDiffDemo() {
  const [files, setFiles] = React.useState<RunDiffFile[]>(SEED)
  const [path, setPath] = React.useState("none")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <RunDiff files={files} runsChanged={2} subtitle="RUN-0420 vs RUN-0417" onSelect={(file) => setPath(file.path)} />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          variant="secondary"
          disabled={files.length >= 4}
          onClick={() =>
            setFiles((rows) => [...rows, { path: "src/agent/verify.ts", status: "added", additions: 27, deletions: 0 }])
          }
        >
          Simulate added file
        </Button>
        <p aria-live="polite" className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-muted-foreground">
          SELECTED / {path.toUpperCase()}
        </p>
      </div>
    </div>
  )
}
