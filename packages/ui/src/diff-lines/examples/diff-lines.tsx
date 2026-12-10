import * as React from "react"

import { DiffLines } from "@kumi/ui/diff-lines"
import { Button } from "@kumi/ui/button"
import type { DiffLine } from "@kumi/ui/diff-lines"

const LINES: DiffLine[] = [
  { kind: "hunk", text: "@@ -1,3 +1,4 @@ theme" },
  { kind: "ctx", text: 'import { theme } from "@kumi/tokens"', oldNo: 1, newNo: 1 },
  { kind: "del", text: 'export const font = "instrument-sans"', oldNo: 2, newNo: null },
  { kind: "add", text: 'export const font = "inter"', oldNo: null, newNo: 2 },
  { kind: "add", text: 'export const telemetry = "openmono"', oldNo: null, newNo: 3 },
  { kind: "ctx", text: "export const radius = 8", oldNo: 3, newNo: 4 },
]

export default function DiffLinesDemo() {
  const [selected, setSelected] = React.useState<number | undefined>(undefined)

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <DiffLines variant="card" lines={LINES} selectedIndex={selected} onRowClick={(_line, index) => setSelected(index)} />
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" disabled={selected === undefined} onClick={() => setSelected(undefined)}>
          Clear selection
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          {selected === undefined ? "click a row" : `selected: ${LINES[selected]?.text ?? ""}`}
        </span>
      </div>
    </div>
  )
}
