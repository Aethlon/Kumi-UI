import { useState } from "react"

import { Figcaption } from "@kumi/ui/figcaption"
import { Figure } from "@kumi/ui/figure"

type Variant = "default" | "framed"
type Align = "start" | "center" | "end"

export default function FigureDemo() {
  const [variant, setVariant] = useState<Variant>("framed")
  const [align, setAlign] = useState<Align>("start")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <Figure variant={variant} align={align}>
        <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 rounded-lg bg-muted">
          <span className="font-dotmatrix text-xs text-muted-foreground uppercase">
            Media / 16:10
          </span>
          <span className="text-xs font-normal text-muted-foreground">
            Replace this well with an image, chart or video.
          </span>
        </div>
        <Figcaption>
          <span className="font-dotmatrix">FIG. 01</span>
          <span>Returns by quarter, indexed to an 8-quarter window.</span>
        </Figcaption>
      </Figure>
      <div className="flex flex-wrap items-center gap-2">
        {(["default", "framed"] as Variant[]).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={variant === value}
            onClick={() => setVariant(value)}
            className="inline-flex h-7 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 font-dotmatrix text-xs text-foreground uppercase transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {value}
          </button>
        ))}
        {(["start", "center", "end"] as Align[]).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={align === value}
            onClick={() => setAlign(value)}
            className="inline-flex h-7 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 font-dotmatrix text-xs text-foreground uppercase transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {value}
          </button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {"Figure " + variant + " / Align " + align}
        </span>
      </div>
    </div>
  )
}
