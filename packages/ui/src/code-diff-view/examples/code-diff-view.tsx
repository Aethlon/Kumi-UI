import * as React from "react"

import { CodeDiffView } from "@kumi/ui/code-diff-view"
import { Button } from "@kumi/ui/button"

const CODE = [
  "@@ -1,5 +1,6 @@ theme",
  ' import { theme } from "@kumi/tokens"',
  "",
  '-export const font = "instrument-sans"',
  '+export const font = "inter"',
  '+export const telemetry = "openmono"',
  " export const radius = 8",
  " export const surface = \"obsidian\"",
].join("\n")

export default function CodeDiffViewDemo() {
  const [mode, setMode] = React.useState<"all" | "changes">("all")

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <CodeDiffView filename="src/theme.ts" code={CODE} mode={mode} onModeChange={setMode} />
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" onClick={() => setMode(mode === "all" ? "changes" : "all")}>
          Toggle mode from parent
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          mode {mode}
        </span>
      </div>
    </div>
  )
}
