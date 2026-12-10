import * as React from "react"

import { PatchView } from "@kumi/ui/patch-view"

const PATCH = [
  "diff --git a/src/theme.ts b/src/theme.ts",
  "--- a/src/theme.ts",
  "+++ b/src/theme.ts",
  "@@ -1,3 +1,3 @@",
  ' import { theme } from "@kumi/tokens"',
  '-export const font = "instrument-sans"',
  '+export const font = "inter"',
  " export const radius = 8",
].join("\n")

export default function PatchViewDemo() {
  const [note, setNote] = React.useState("Patch ready to copy")

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <PatchView
        patch={PATCH}
        filename="theme.patch"
        onCopy={(patch) => setNote(`Copied ${patch.split("\n").length} patch lines`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {note}
      </p>
    </div>
  )
}
