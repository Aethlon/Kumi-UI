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

const SEQUENCE = [1, 3, 4, 2]

export default function DiffLinesDemo() {
  const [selected, setSelected] = React.useState<number | undefined>(1)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    const id = window.setInterval(() => {
      setSelected((value) => {
        const index = SEQUENCE.indexOf(value ?? -1)
        return SEQUENCE[(index + 1) % SEQUENCE.length]
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  return (
    <div
      className="flex w-full max-w-2xl flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <DiffLines variant="card" lines={LINES} selectedIndex={selected} onRowClick={(_line, index) => setSelected(index)} />
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" className="min-h-11 sm:min-h-9" disabled={selected === undefined} onClick={() => setSelected(undefined)}>
          Clear selection
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          {selected === undefined ? "click a row" : `selected: ${LINES[selected]?.text ?? ""}`}
        </span>
      </div>
    </div>
  )
}
