import * as React from "react"

import { PatchViewer } from "@kumi/ui/patch-viewer"
import { Button } from "@kumi/ui/button"

const PATCH = [
  "diff --git a/src/theme.ts b/src/theme.ts",
  "index 3f2a1b9..9c8d7e6 100644",
  "--- a/src/theme.ts",
  "+++ b/src/theme.ts",
  "@@ -1,3 +1,4 @@",
  ' import { theme } from "@kumi/tokens"',
  '-export const font = "instrument-sans"',
  '+export const font = "inter"',
  '+export const telemetry = "openmono"',
  " export const radius = 8",
].join("\n")

export default function PatchViewerDemo() {
  const [round, setRound] = React.useState(0)

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <PatchViewer
        key={round}
        patch={PATCH}
        title="theme patch"
        onApply={async () => {
          await new Promise((resolve) => window.setTimeout(resolve, 700))
        }}
      />
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" onClick={() => setRound((n) => n + 1)}>
          Reset patch
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          round {round + 1}
        </span>
      </div>
    </div>
  )
}
