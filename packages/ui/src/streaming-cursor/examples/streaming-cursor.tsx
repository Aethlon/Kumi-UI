import * as React from "react"

import { Button } from "@kumi/ui/button"
import { StreamingCursor } from "@kumi/ui/streaming-cursor"
import type { StreamingCursorShape } from "@kumi/ui/streaming-cursor"

const SHAPES: { id: StreamingCursorShape; label: string }[] = [
  { id: "bar", label: "Bar" },
  { id: "block", label: "Block" },
  { id: "underline", label: "Underline" },
  { id: "dot", label: "Dot" },
]

export function StreamingCursorExample() {
  const [shape, setShape] = React.useState<StreamingCursorShape>("bar")
  const [active, setActive] = React.useState(true)

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <div className="rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)]">
        <p className="text-sm font-normal text-foreground">
          Drafting the reply
          <StreamingCursor cursor={shape} active={active} className="ml-1" />
        </p>
        <p className="mt-2 text-sm font-normal text-muted-foreground">
          Tokens land one at a time
          <StreamingCursor cursor="block" tone="muted" size="sm" active={active} className="ml-1" />
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Cursor shape">
        {SHAPES.map((entry) => (
          <Button
            key={entry.id}
            size="sm"
            variant={shape === entry.id ? "secondary" : "ghost"}
            aria-pressed={shape === entry.id}
            onClick={() => setShape(entry.id)}
          >
            {entry.label}
          </Button>
        ))}
        <Button
          size="sm"
          variant="ghost"
          aria-pressed={active}
          onClick={() => setActive((value) => !value)}
        >
          {active ? "Pause caret" : "Animate caret"}
        </Button>
      </div>
    </div>
  )
}

export default StreamingCursorExample
