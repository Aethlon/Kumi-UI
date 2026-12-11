import * as React from "react"

import { DiffGutter } from "@kumi/ui/diff-gutter"
import { Button } from "@kumi/ui/button"

const SEQUENCE = [12, 13, 14, 11]

export default function DiffGutterDemo() {
  const [current, setCurrent] = React.useState(12)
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
      setCurrent((value) => {
        const index = SEQUENCE.indexOf(value)
        return SEQUENCE[(index + 1) % SEQUENCE.length] ?? SEQUENCE[0]
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  return (
    <div
      className="flex w-full max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" className="min-h-11 sm:min-h-9" disabled={current <= 10} onClick={() => setCurrent((n) => n - 1)}>
          Previous
        </Button>
        <Button size="sm" variant="secondary" className="min-h-11 sm:min-h-9" disabled={current >= 14} onClick={() => setCurrent((n) => n + 1)}>
          Next
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          current {current}
        </span>
      </div>
      <div className="overflow-x-auto overscroll-x-contain rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]">
        <DiffGutter
          entries={[
            { value: 10, secondary: 10, kind: "ctx" },
            { value: 11, secondary: 11, kind: "ctx" },
            { value: null, secondary: 12, kind: "add" },
            { value: 12, secondary: 13, kind: "ctx" },
            { value: 13, secondary: null, kind: "del" },
            { value: 14, secondary: 14, kind: "ctx" },
          ]}
          currentLine={current}
        />
      </div>
    </div>
  )
}
