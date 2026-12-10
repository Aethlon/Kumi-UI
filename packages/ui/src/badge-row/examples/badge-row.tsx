import * as React from "react"

import { Button } from "@kumi/ui/button"
import { BadgeRow, type BadgeRowItem } from "@kumi/ui/badge-row"

const POOL: BadgeRowItem[] = [
  { id: "stable", label: "stable", variant: "default" },
  { id: "core", label: "core", variant: "secondary" },
  { id: "telemetry", label: "telemetry", variant: "secondary" },
  { id: "a11y", label: "a11y", variant: "outline" },
  { id: "docs", label: "docs", variant: "outline" },
  { id: "beta", label: "beta", variant: "destructive" },
  { id: "motion", label: "motion", variant: "ghost" },
]

export default function BadgeRowExample() {
  const [count, setCount] = React.useState(4)
  const [max, setMax] = React.useState(3)
  const items = POOL.slice(0, count)
  const hidden = Math.max(0, items.length - max)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Visible badges">
        {[2, 3, 5].map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={max === value ? "default" : "secondary"}
            aria-pressed={max === value}
            onClick={() => setMax(value)}
            className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
          >
            Max {value}
          </Button>
        ))}
      </div>
      <BadgeRow items={items} max={max} />
      <div className="flex flex-wrap gap-1.5">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={count >= POOL.length}
          onClick={() => setCount((value) => Math.min(POOL.length, value + 1))}
          className="min-h-9 sm:min-h-7"
        >
          Add tag
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={count <= 1}
          onClick={() => setCount((value) => Math.max(1, value - 1))}
          className="min-h-9 sm:min-h-7"
        >
          Remove tag
        </Button>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {items.length} tags - {hidden} folded
      </p>
    </div>
  )
}
