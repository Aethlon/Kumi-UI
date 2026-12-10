import * as React from "react"

import { DiffGutter } from "@kumi/ui/diff-gutter"
import { Button } from "@kumi/ui/button"

export default function DiffGutterDemo() {
  const [current, setCurrent] = React.useState(12)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" disabled={current <= 10} onClick={() => setCurrent((n) => n - 1)}>
          Previous
        </Button>
        <Button size="sm" variant="secondary" disabled={current >= 14} onClick={() => setCurrent((n) => n + 1)}>
          Next
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          current {current}
        </span>
      </div>
      <div className="overflow-hidden rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]">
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
