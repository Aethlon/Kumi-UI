import * as React from "react"

import { Button } from "@kumi/ui/button"
import { LayoutCard, type LayoutPattern } from "@kumi/ui/layout-card"
import { useDemoValues } from "@kumi/ui/playground"

const PATTERNS: { value: LayoutPattern; label: string; name: string; description: string }[] = [
  {
    value: "hero-left",
    label: "Hero left",
    name: "Landing hero",
    description: "Copy leads left; media anchors right.",
  },
  {
    value: "hero-center",
    label: "Hero center",
    name: "Launch",
    description: "Centered copy over a wide media band.",
  },
  {
    value: "split",
    label: "Split",
    name: "Feature split",
    description: "Equal halves — media beside stacked content.",
  },
  {
    value: "grid",
    label: "Grid",
    name: "Card grid",
    description: "Uniform cells for collections and galleries.",
  },
]

/* The pattern chips drive the card's `pattern` prop, so the wireframe,
   name, description and breakpoint meta all switch together. Selecting
   the card is tracked separately and resets when the pattern changes. */
export default function LayoutCardExample() {
  const v = useDemoValues<{ variant: "default" | "quiet"; disabled: boolean }>("layout-card")
  const [pattern, setPattern] = React.useState<LayoutPattern>("hero-left")
  const [selected, setSelected] = React.useState(false)
  const active = PATTERNS.find((item) => item.value === pattern) ?? PATTERNS[0]

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div role="group" aria-label="Layout pattern" className="flex flex-wrap gap-1.5">
        {PATTERNS.map((item) => (
          <Button
            key={item.value}
            type="button"
            size="sm"
            variant={item.value === pattern ? "default" : "secondary"}
            aria-pressed={item.value === pattern}
            onClick={() => {
              setPattern(item.value)
              setSelected(false)
            }}
            className="min-h-9 flex-1 sm:flex-none"
          >
            {item.label}
          </Button>
        ))}
      </div>
      <LayoutCard
        variant={v.variant}
        disabled={v.disabled}
        name={active.name}
        description={active.description}
        pattern={pattern}
        selected={selected}
        onSelect={() => setSelected(true)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        {active.label} · {selected ? "Selected" : "Not selected"}
      </p>
      <LayoutCard
        name="Grid (locked)"
        description="Unavailable until a collection exists."
        pattern="grid"
        variant="quiet"
        size="sm"
        disabled
      />
    </div>
  )
}
