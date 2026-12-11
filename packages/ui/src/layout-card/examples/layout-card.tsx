import * as React from "react"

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

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living example: the autoplay loop cycles the pattern every 2.6s so the
   wireframe, name and breakpoint meta switch together. It pauses on
   hover/focus and hands over permanently on the first interaction. */
export default function LayoutCardExample() {
  const v = useDemoValues<{ variant: "default" | "quiet"; disabled: boolean }>("layout-card")
  const [pattern, setPattern] = React.useState<LayoutPattern>("hero-left")
  const [selected, setSelected] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const active = PATTERNS.find((item) => item.value === pattern) ?? PATTERNS[0]

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setPattern((current) => {
        const index = PATTERNS.findIndex((item) => item.value === current)
        return PATTERNS[(index + 1) % PATTERNS.length]?.value ?? "hero-left"
      })
      setSelected(false)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="flex w-full max-w-sm flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <LayoutCard
        variant={v.variant}
        disabled={v.disabled}
        name={active.name}
        description={active.description}
        pattern={pattern}
        selected={selected}
        onSelect={() => setSelected((value) => !value)}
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
